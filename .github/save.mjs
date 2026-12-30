// 由 save.yml 執行。issue 內容一律當成不可信的資料。
import { mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { inflateRawSync } from "node:zlib";
import { execFileSync } from "node:child_process";
import { createRequire } from "node:module";
const { CLEAN } = createRequire(import.meta.url)("../clean.js");

const { issue, repository } = JSON.parse(readFileSync(process.env.GITHUB_EVENT_PATH, "utf8"));
const API = `${process.env.GITHUB_API_URL || "https://api.github.com"}/repos/${repository.full_name}`;
const api = async (path, method = "GET", body) => {
  const res = await fetch(API + path, { method, headers: { Authorization: `Bearer ${process.env.GITHUB_TOKEN}`, Accept: "application/vnd.github+json" }, body: body && JSON.stringify(body) });
  if (!res.ok) throw Object.assign(new Error(`GitHub ${method} ${path.split("?")[0]} ${res.status}`), { status: res.status });
  return res.status === 204 ? null : res.json();
};
class Refused extends Error {}

const unpack = body => {
  const m = /<!-- sara:([zj])([\w-]{1,60000}) -->/.exec(body);
  if (!m) throw new Refused("找不到內容，請從網站重新按一次存檔。");
  try {
    const bytes = Buffer.from(m[2], "base64url");
    return JSON.parse((m[1] === "z" ? inflateRawSync(bytes, { maxOutputLength: 200000 }) : bytes).toString("utf8"));
  } catch { throw new Refused("內容不完整，請從網站重新按一次存檔。"); }
};

// 只抓 GitHub 自己的附件網址；縮小並去掉拍攝地點等資訊
const savePhoto = async (body, id) => {
  const url = /https:\/\/github\.com\/user-attachments\/assets\/[0-9a-f-]{36}/.exec(body)?.[0];
  if (!url) return null;
  const res = await fetch(url);
  const type = /^image\/(jpeg|png|gif|webp)/.exec(res.headers.get("content-type") || "")?.[1];
  if (!res.ok || !type) throw new Refused("照片讀不到，請換成 JPG 或 PNG 再試一次。");
  const bytes = Buffer.from(await res.arrayBuffer());
  if (bytes.length > 25e6) throw new Refused("照片太大，請換小一點的。");
  const dir = mkdtempSync("/tmp/photo-");
  writeFileSync(`${dir}/in`, bytes);
  execFileSync("sudo", ["apt-get", "install", "-y", "-qq", "imagemagick"], { stdio: "ignore" });
  execFileSync("convert", [`${type}:${dir}/in[0]`, "-auto-orient", "-resize", "1200x1200>", "-strip", "-quality", "82", `jpeg:${dir}/out`]);
  const path = `photos/${id}-${issue.number}.jpg`;
  await retry(() => api(`/contents/${path}`, "PUT", { message: `新增照片（#${issue.number}）`, content: readFileSync(`${dir}/out`).toString("base64") }));
  return path;
};

// 同時有別的存檔時 GitHub 會回 409，等一下重讀再寫
const retry = async work => {
  for (let tries = 0; ; tries++) {
    try { return await work(); } catch (e) {
      if (e.status !== 409 || tries >= 6) throw e;
      await new Promise(ok => setTimeout(ok, 500 + Math.random() * 1500));
    }
  }
};

const LABEL = { recipes: "配方", dishes: "菜色", orders: "訂單", wishes: "許願" };
const VALID_ID = /^[a-z0-9][a-z0-9-]{0,60}$/;
const run = async () => {
  const { permission } = await api(`/collaborators/${encodeURIComponent(issue.user.login)}/permission`);
  if (!["admin", "write"].includes(permission)) throw new Refused("這個帳號沒有存檔的權限。");
  const { kind, op, id, ids, value, addPhoto, rev } = unpack(issue.body) || {};
  if (!Object.hasOwn(LABEL, kind) || !["save", "delete", "clear"].includes(op)) throw new Refused("內容不正確，請從網站重新按一次存檔。");
  const targets = op === "clear" ? ids : [id];
  if (!Array.isArray(targets) || !targets.length || targets.length > 500 || !targets.every(x => typeof x === "string" && VALID_ID.test(x))) throw new Refused("內容不正確，請從網站重新按一次存檔。");
  let item;
  if (op === "save") {
    item = CLEAN[kind]({ ...value, id });
    if (!item) throw new Refused("內容不完整，請從網站重新填一次。");
    if (addPhoto && "photo" in item) item.photo = await savePhoto(issue.body, id) || item.photo;
    delete item.id;
    item.n = Number(value.n) || 0;
    item.rev = String(rev || "").replace(/\W/g, "").slice(0, 20);
  }
  await retry(async () => {
    const file = await api("/contents/data.json");
    const all = JSON.parse(Buffer.from(file.content, "base64").toString("utf8"));
    const list = all[kind] ||= {};
    const old = Object.hasOwn(list, targets[0]) ? list[targets[0]] : null;
    const name = item?.name || old?.name || (op === "clear" ? `${targets.length} 筆` : targets[0]);
    if (item && (kind === "orders" || kind === "wishes")) {
      // 送出後只能改進度；時間以 GitHub 收到的為準
      list[id] = old ? { ...old, status: item.status, rev: item.rev } : { ...item, status: 0, at: issue.created_at };
    } else if (item) list[id] = item;
    else for (const x of targets) delete list[x];
    const message = `${item ? "存" : "刪除"}${LABEL[kind]}：${String(name).replace(/\s+/g, " ")}（#${issue.number}）`;
    await api("/contents/data.json", "PUT", { message, sha: file.sha, content: Buffer.from(JSON.stringify(all, null, 1) + "\n").toString("base64") });
  });
};

try {
  await run();
  await api(`/issues/${issue.number}`, "PATCH", { state: "closed", state_reason: "completed" });
} catch (e) {
  console.error(e.message);
  await api(`/issues/${issue.number}/comments`, "POST", { body: e instanceof Refused ? `沒有存檔：${e.message}` : "沒有存檔：GitHub 暫時出錯，請從網站再存一次。" });
  await api(`/issues/${issue.number}`, "PATCH", { state: "closed", state_reason: "not_planned" });
  process.exitCode = e instanceof Refused ? 0 : 1;
}
