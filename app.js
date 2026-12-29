const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";");
const seeds = (pts, c) => pts.map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="4" ry="2.4" fill="${c}"/>`).join("");
const ART = {
  toast: `<path d="M28 150V84C16 42 70 24 90 50 100 22 142 22 152 50 172 24 226 42 212 84v66q0 8-8 8H36q-8 0-8-8z" fill="#d98a35"/><path d="M34 96q88-16 172 0v50q0 6-6 6H40q-6 0-6-6z" fill="#f6cf86"/><path d="M180 38c34 0 40 26 32 46v66q0 8-8 8h-28q10-60 4-120z" fill="#8f4a16" opacity=".3"/><path d="M90 52q-6 22 0 40M152 52q6 22 0 40" stroke="#9b551c" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M42 62q8-16 26-16M104 48q10-10 24-8" stroke="#ffd592" stroke-width="7" fill="none" stroke-linecap="round"/>`,
  shio: `<path d="M12 122C40 60 90 42 120 42s80 18 108 80c4 12-10 16-22 10q-86-28-172 0c-12 6-26 2-22-10z" fill="#e09a3e"/><path d="M12 122q12-26 30-44 4 28-8 54c-12 6-26 2-22-10zM228 122q-12-26-30-44-4 28 8 54c12 6 26 2 22-10zM140 44q26 6 40 18 8 30 4 62-20-4-40-6 8-40-4-74z" fill="#a85c1d" opacity=".5"/><path d="M62 64q12 30 4 60M98 46q12 36 2 74M140 44q10 38 2 74M178 62q10 32 4 62" stroke="#96501a" stroke-width="4" fill="none"/><path d="M74 66q8-8 18-10M112 54q10-2 18 0" stroke="#ffe0a0" stroke-width="6" stroke-linecap="round"/><g fill="#fff"><path d="M108 70h7v7h-7zM122 84h6v6h-6zM84 82h6v6h-6zM150 72h6v6h-6zM160 88h6v6h-6zM112 98h6v6h-6z"/></g>`,
  bagel: `<path fill-rule="evenodd" d="M120 30c62 0 100 30 100 66s-38 64-100 64S20 132 20 96s38-66 100-66zm0 44c-22 0-34 8-34 18s12 18 34 18 34-8 34-18-12-18-34-18z" fill="#cf7d2c"/><path d="M22 106c8 32 44 54 98 54s90-22 98-54c-14 20-50 32-98 32s-84-12-98-32z" fill="#8f4a16" opacity=".45"/><path d="M46 72q22-24 60-28" stroke="#ffd08a" stroke-width="9" fill="none" stroke-linecap="round"/>${seeds([[62,92],[72,112],[104,124],[140,122],[170,108],[182,86],[166,66],[136,54],[96,60],[196,100],[50,108]], "#fff0c9")}`,
  cinnamon: `<path d="M24 88v36c0 22 44 36 96 36s96-14 96-36V88z" fill="#a9601f"/><ellipse cx="120" cy="86" rx="96" ry="52" fill="#eeb55f"/><path d="M120 88c8-8 24 0 18 10-8 14-46 10-48-10-2-24 40-34 66-18 32 20 12 52-34 52-50 0-78-24-68-48" stroke="#81431a" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M40 70c18-28 70-38 104-30 14 4 8 14-4 14-34 0-46 10-62 26-8 8-2 40-14 40s-6-22-14-30-16-10-10-20zM164 58c20 0 42 16 38 34-2 12-10 8-10 26 0 12-12 12-12 0 0-26-8-22-20-34-8-10-6-26 4-26z" fill="#fff"/>`,
  focaccia: `<path d="M18 108l30-58q4-8 14-8h116q10 0 14 8l30 58v28q0 10-10 10H28q-10 0-10-10z" fill="#b06a20"/><path d="M18 106l30-56q4-8 14-8h116q10 0 14 8l30 56q2 10-10 10H28q-12 0-10-10z" fill="#f0b64e"/><g fill="#c9832c"><ellipse cx="78" cy="60" rx="10" ry="5"/><ellipse cx="126" cy="56" rx="10" ry="5"/><ellipse cx="60" cy="96" rx="12" ry="6"/><ellipse cx="116" cy="98" rx="12" ry="6"/><ellipse cx="184" cy="94" rx="12" ry="6"/></g><g fill="#d8352a"><ellipse cx="100" cy="76" rx="13" ry="9"/><ellipse cx="156" cy="80" rx="13" ry="9"/><ellipse cx="168" cy="56" rx="11" ry="7"/><ellipse cx="86" cy="104" rx="13" ry="8"/></g><path d="M60 78l22-8M128 84l12 14M138 66l14-6M196 78l10 12" stroke="#40682c" stroke-width="5" stroke-linecap="round"/>`,
  boule: `<path d="M16 126c0-54 46-92 104-92s104 38 104 92c0 22-32 32-104 32S16 148 16 126z" fill="#b3631f"/><path d="M170 46c34 16 54 46 54 80 0 22-32 32-104 32 56-14 74-60 50-112z" fill="#6f3511" opacity=".45"/><path d="M58 112q14-46 62-66 6 40-62 66zM104 126q12-46 58-62 8 40-58 62z" fill="#f4cd8b"/><g stroke="#fff3dc" stroke-width="4" stroke-linecap="round" opacity=".85"><path d="M34 112q8-24 26-40M172 130q14-10 20-26M70 140q18 6 36 6" fill="none"/></g>`,
};
const art = k => `<svg viewBox="0 0 240 180" aria-hidden="true"><ellipse cx="126" cy="156" rx="104" ry="13" fill="#3a1a0a" opacity=".2"/>${ART[k] || ART.toast}</svg>`;
const pic = r => r.photo ? `<img src="${esc(r.photo)}" alt="${esc(r.name)}">` : art(r.art);

// 配方存在 Firestore 的 recipes，每份一個文件，內容是和 recipes.js 同格式的 JSON 字串。
// 只有 firestore.rules 列出的帳號能讀寫；這裡只負責登入和畫面。
const SESSION = "sara-bakery-login";
const session = {
  get: () => { try { return JSON.parse(localStorage.getItem(SESSION)); } catch { return null; } },
  set: v => localStorage.setItem(SESSION, JSON.stringify(v)),
  clear: () => { try { localStorage.removeItem(SESSION); } catch { } },
};
const text = v => v == null ? "" : String(v).trim();
// 整理成固定格式；缺名稱、份數或材料時回傳 null
const clean = r => {
  if (!r || typeof r !== "object") return null;
  const groups = (Array.isArray(r.groups) ? r.groups : []).map(x => ({
    name: text(x?.name) || "麵團", fixed: !!x?.fixed,
    items: (Array.isArray(x?.items) ? x.items : []).filter(Array.isArray).map(i => [text(i[0]), Number(i[1])]).filter(i => i[0] && i[1] > 0 && isFinite(i[1])),
  })).filter(x => x.items.length);
  const count = Number(r.count);
  if (!text(r.id) || !text(r.name) || !groups.length || !Number.isInteger(count) || count < 1 || count > 200) return null;
  return {
    id: text(r.id), name: text(r.name), category: text(r.category) || "其他", art: Object.hasOwn(ART, r.art) ? r.art : "toast", photo: text(r.photo),
    intro: text(r.intro), count, unit: text(r.unit) || "個", time: text(r.time), bake: text(r.bake),
    groups, steps: (Array.isArray(r.steps) ? r.steps : []).map(text).filter(Boolean), tip: text(r.tip),
  };
};
const LOGIN_AGAIN = "登入已失效，請重新登入。";
const request = async (url, options) => {
  let res;
  try { res = await fetch(url, { cache: "no-store", ...options }); } catch { throw new Error("連不上網路，請檢查後再試一次。"); }
  const data = await res.json().catch(() => ({}));
  if (res.ok) return data;
  throw Object.assign(new Error(`伺服器沒有接受（代碼 ${res.status}），請稍後再試。`), { status: res.status, code: String(data.error?.message || data.error?.status || "") });
};
const post = (url, body) => request(`${url}?key=${FIREBASE.apiKey}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
const ACCOUNTS = "https://identitytoolkit.googleapis.com/v1/accounts";
const signIn = async (email, password) => {
  let d;
  try { d = await post(`${ACCOUNTS}:signInWithPassword`, { email, password, returnSecureToken: true }); } catch (e) {
    if (/INVALID_LOGIN|INVALID_PASSWORD|EMAIL_NOT_FOUND|INVALID_EMAIL/.test(e.code)) e.message = "帳號或密碼不對。";
    if (/USER_DISABLED/.test(e.code)) e.message = "這個帳號已停用。";
    if (/TOO_MANY_ATTEMPTS/.test(e.code)) e.message = "試太多次了，請過幾分鐘再登入。";
    throw e;
  }
  try { session.set({ refresh: d.refreshToken, token: d.idToken, until: Date.now() + d.expiresIn * 1000 }); } catch { throw new Error("瀏覽器不允許儲存登入狀態。如果正在用無痕模式，請改用一般視窗。"); }
};
// 登入憑證一小時到期，快到期時自動換新，不用重新輸入密碼
const token = async () => {
  const s = session.get();
  if (!s) throw new Error(LOGIN_AGAIN);
  if (s.until - Date.now() > 60000) return s.token;
  try {
    const d = await post("https://securetoken.googleapis.com/v1/token", { grant_type: "refresh_token", refresh_token: s.refresh });
    session.set({ refresh: d.refresh_token, token: d.id_token, until: Date.now() + d.expires_in * 1000 });
    return d.id_token;
  } catch (e) {
    if (e.status === 400 || e.status === 403) { session.clear(); e.message = LOGIN_AGAIN; }
    throw e;
  }
};
const DOCS = `projects/${FIREBASE.projectId}/databases/(default)/documents`;
const db = async (path, method = "GET", body) => {
  const headers = { Authorization: `Bearer ${await token()}`, "Content-Type": "application/json" };
  try {
    return await request(`https://firestore.googleapis.com/v1/${DOCS}${path}`, { method, headers, body: body && JSON.stringify(body) });
  } catch (e) {
    if (e.status === 401) { session.clear(); e.message = LOGIN_AGAIN; }
    if (e.status === 403) e.message = "這個帳號沒有權限看或改配方。";
    if (e.status === 409 || e.status === 412 || /FAILED_PRECONDITION|does not match|NOT_FOUND/i.test(e.code)) e.message = "這份配方剛剛被另一個人改過。請另開一頁看最新內容，再決定要不要重新修改。";
    throw e;
  }
};
const versions = {};
const loadAll = async () => {
  const list = [];
  let page = "";
  do {
    const d = await db(`/recipes?pageSize=300${page && "&pageToken=" + encodeURIComponent(page)}`);
    for (const x of d.documents || []) {
      const id = decodeURIComponent(x.name.split("/").pop());
      versions[id] = x.updateTime;
      try { list.push({ ...JSON.parse(x.fields.json.stringValue), id }); } catch { }
    }
    page = d.nextPageToken || "";
  } while (page);
  return list;
};
// 帶著讀到時的版本去寫，兩個人同時改同一份時不會默默蓋掉對方
const write = r => db(":commit", "POST", { writes: [{
  update: { name: `${DOCS}/recipes/${r.id}`, fields: { json: { stringValue: JSON.stringify(r) } } },
  currentDocument: versions[r.id] ? { updateTime: versions[r.id] } : { exists: false },
}] });

const showLogin = (message = "") => {
  if ($("#new")) $("#new").hidden = true;
  const main = $("main");
  main.className = "wrap narrow";
  main.innerHTML = `<form id="login"><h1>登入</h1><p>登入後就能看配方和編輯。</p><label>Email<input id="email" type="email" autocomplete="username" required></label><label>密碼<input id="password" type="password" autocomplete="current-password" required></label><p id="login-error" class="error" role="alert">${esc(message)}</p><button class="button">登入</button> <button type="button" class="soft" id="forgot">忘記密碼</button></form>`;
  const say = t => { $("#login-error").textContent = t; };
  $("#login").onsubmit = async e => {
    e.preventDefault();
    const button = $("#login .button");
    button.disabled = true;
    say("");
    try { await signIn($("#email").value.trim(), $("#password").value); location.reload(); } catch (err) { say(err.message); button.disabled = false; }
  };
  $("#forgot").onclick = async () => {
    const email = $("#email").value.trim();
    if (!email) return say("請先填 Email，再按忘記密碼。");
    try { await post(`${ACCOUNTS}:sendOobCode`, { requestType: "PASSWORD_RESET", email }); } catch (err) {
      if (!/EMAIL_NOT_FOUND/.test(err.code)) return say(err.message);
    }
    say("如果這個 Email 有帳號，重設密碼的信已經寄出。");
  };
};

(async () => {
if (!FIREBASE.apiKey) return void ($("main").innerHTML = '<p class="wrap">網站正在設定中。</p>');
if (!session.get()) return showLogin();
let saved;
try { saved = await loadAll(); } catch (e) {
  if (!session.get()) return showLogin(e.message);
  $("main").innerHTML = `<div class="wrap"><p class="error" role="alert">${esc(e.message)}</p><button type="button" class="button" id="retry">再試一次</button> <button type="button" class="soft" id="out">登出</button></div>`;
  $("#retry").onclick = () => location.reload();
  $("#out").onclick = () => { session.clear(); location.reload(); };
  return;
}
$("footer").insertAdjacentHTML("beforeend", '<br><button type="button" class="soft" id="logout">登出</button>');
$("#logout").onclick = () => { session.clear(); location.href = "index.html"; };
// 刪掉的範例在資料庫留一筆 deleted，才不會又從 recipes.js 冒出來
const deleted = new Set(saved.filter(r => r.deleted).map(r => r.id));
const mine = saved.filter(r => !r.deleted).map(clean).filter(Boolean).sort((a, b) => a.id < b.id ? 1 : -1);
// 改過的範例和原本的 id 相同，會取代 recipes.js 裡的那份
const isExample = r => RECIPES.some(x => x.id === r.id);
const ALL = [...mine.filter(r => !isExample(r)), ...RECIPES.filter(r => !deleted.has(r.id)).map(r => mine.find(x => x.id === r.id) || r)];

if ($("#grid")) {
  $("#hero").innerHTML = ["boule", "toast", "cinnamon", "shio", "bagel"].map(art).join("");
  const cats = ["全部", ...new Set(ALL.map(r => r.category))];
  let cat = "全部";
  $("#filters").innerHTML = cats.map(c => `<button type="button" aria-pressed="${c === cat}">${esc(c)}</button>`).join("");
  const draw = () => {
    const q = $("#search").value.trim().toLowerCase();
    const list = ALL.filter(r => (cat === "全部" || r.category === cat) &&
      [r.name, r.intro, ...r.groups.flatMap(g => g.items.map(i => i[0]))].join(" ").toLowerCase().includes(q));
    $("#grid").innerHTML = list.map(r => `<a class="card" href="recipe.html?id=${encodeURIComponent(r.id)}"><div class="pic">${pic(r)}</div><h3>${esc(r.name)}</h3><p>${esc(r.intro)}</p><small>${r.count} ${esc(r.unit)}${r.time ? "・" + esc(r.time) : ""}</small></a>`).join("") || "<p>找不到符合的食譜，換個關鍵字試試。</p>";
  };
  $("#filters").onclick = e => {
    if (e.target.tagName !== "BUTTON") return;
    cat = e.target.textContent;
    for (const b of $("#filters").children) b.setAttribute("aria-pressed", b === e.target);
    draw();
  };
  $("#search").oninput = draw;
  draw();
  $("#new").hidden = false;
}

if ($("#recipe")) {
  const r = ALL.find(x => x.id === new URLSearchParams(location.search).get("id"));
  if (!r) $("#recipe").innerHTML = `<div class="wrap"><h1>找不到這份食譜</h1><p><a href="index.html">回到所有食譜</a></p></div>`;
  else {
    document.title = `${r.name}｜Sara Bakery`;
    $("#recipe").innerHTML = `<section class="intro"><div><h1>${esc(r.name)}</h1><p>${esc(r.intro)}</p><dl>${[["時間", r.time], ["烘烤", r.bake]].filter(x => x[1]).map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl><div class="own"><a class="button" href="edit.html?id=${encodeURIComponent(r.id)}">編輯</a><button type="button" class="soft" id="delete">刪除</button></div><p id="message" class="error" role="alert"></p></div><div class="pic">${pic(r)}</div></section>
    <div class="wrap cols"><section><h2>材料</h2><div class="amount"><label for="count">我要做</label><button type="button" id="less" aria-label="減少">−</button><input id="count" type="number" min="1" max="200" inputmode="numeric" value="${r.count}"><button type="button" id="more" aria-label="增加">＋</button><span>${esc(r.unit)}</span></div><div id="items"></div></section>
    <section><h2>做法</h2><small>${r.steps.length ? `步驟裡的份數和烤模以 ${r.count} ${esc(r.unit)}為準。` : "還沒有寫步驟。"}</small><ol>${r.steps.map((s, i) => `<li><label><input type="checkbox" id="step${i}"><span>${esc(s)}</span></label></li>`).join("")}</ol>${r.tip ? `<p class="tip">${esc(r.tip)}</p>` : ""}<button type="button" class="button" id="print">列印食譜</button></section></div>`;
    const g = n => (n < 10 ? Math.round(n * 10) / 10 : Math.round(n)) + " g";
    const draw = () => {
      const n = Math.min(200, Math.max(1, Math.round(+$("#count").value) || 1)), k = n / r.count;
      const dough = r.groups.filter(x => x.name === "麵團" || x.name === "湯種").flatMap(x => x.items).reduce((a, i) => a + i[1], 0) * k;
      $("#items").innerHTML = r.groups.map(x => `<h3>${esc(x.name)}${x.fixed ? "（固定份量）" : ""}</h3><ul>${x.items.map(([a, w]) => `<li><span>${esc(a)}</span><b>${g(x.fixed ? w : w * k)}</b></li>`).join("")}</ul>`).join("") + (dough ? `<p class="total">麵團總重 ${g(dough)}，每${esc(r.unit)}約 ${g(dough / n)}</p>` : "");
      return n;
    };
    $("#count").oninput = draw;
    $("#count").onchange = () => { $("#count").value = draw(); };
    const step = d => { $("#count").value = draw() + d; $("#count").value = draw(); };
    $("#less").onclick = () => step(-1);
    $("#more").onclick = () => step(1);
    $("#print").onclick = () => print();
    $("#delete").onclick = async e => {
      if (!confirm(`要刪除「${r.name}」嗎？兩個人都會看不到，而且無法復原。`)) return;
      e.target.disabled = true;
      $("#message").textContent = "";
      try {
        await write({ id: r.id, deleted: true });
        location.href = "index.html#recipes";
      } catch (err) {
        $("#message").textContent = err.message;
        e.target.disabled = false;
      }
    };
    draw();
  }
}

if ($("#edit")) {
  const form = $("#edit"), f = form.elements, id = new URLSearchParams(location.search).get("id");
  const old = ALL.find(r => r.id === id);
  let dirty = false;
  $("#loading").remove();
  $("#existing").hidden = !!id;
  form.hidden = false;
  $("#pick").innerHTML = ALL.map(r => `<a class="soft" href="edit.html?id=${encodeURIComponent(r.id)}">${esc(r.name)}</a>`).join("");
  if (id && !old) {
    form.hidden = true;
    $("#title").textContent = "找不到這份配方";
  }
  const row = ([a, w] = ["", ""]) => `<div class="item"><input class="what" aria-label="材料" placeholder="材料" maxlength="40" value="${esc(a)}"><input class="grams" aria-label="公克" placeholder="公克" type="number" min="0" step="any" inputmode="decimal" value="${esc(w)}"><button type="button" class="soft remove" aria-label="刪除這行">×</button></div>`;
  const group = x => `<section class="group"><div class="row"><label>這組的名稱<input class="group-name" list="group-names" maxlength="20" value="${esc(x.name)}"></label><label class="check"><input class="fixed" type="checkbox"${x.fixed ? " checked" : ""}>份量固定，不跟著數量換算</label></div><div class="items">${x.items.map(row).join("")}</div><button type="button" class="soft add">＋ 加材料</button></section>`;
  const blank = name => ({ name, items: [["", ""], ["", ""], ["", ""]] });
  $("#cats").innerHTML = [...new Set(ALL.map(r => r.category))].map(c => `<option value="${esc(c)}">`).join("");
  $("#arts").insertAdjacentHTML("beforeend", Object.keys(ART).map((k, i) => `<label><input type="radio" name="art" value="${k}" aria-label="插圖 ${i + 1}"${k === (old?.art || "toast") ? " checked" : ""}>${art(k)}</label>`).join(""));
  $("#groups").innerHTML = (old ? old.groups : [blank("麵團")]).map(group).join("");
  if (old) {
    $("#title").textContent = "編輯配方";
    document.title = "編輯配方｜Sara Bakery";
    for (const k of ["name", "count", "unit", "category", "time", "bake", "intro", "tip"]) f[k].value = old[k];
    f.steps.value = old.steps.join("\n");
  }
  const add = (box, focus) => {
    box.insertAdjacentHTML("beforeend", row());
    if (focus) box.lastElementChild.querySelector("input").focus();
  };
  form.oninput = e => {
    dirty = true;
    if (e.target.hasAttribute("aria-invalid")) { e.target.removeAttribute("aria-invalid"); $("#error").textContent = ""; }
  };
  onbeforeunload = e => { if (dirty) e.preventDefault(); };
  form.onclick = e => {
    if (e.target.matches(".add")) add(e.target.previousElementSibling, true);
    if (e.target.matches(".remove")) {
      dirty = true;
      const box = e.target.closest(".items"), section = box.parentElement;
      e.target.parentElement.remove();
      if (box.children.length) return;
      if ($("#groups").children.length > 1) section.remove();
      else add(box, true);
    }
  };
  $("#add-group").onclick = () => {
    $("#groups").insertAdjacentHTML("beforeend", group(blank("")));
    $("#groups").lastElementChild.querySelector("input").focus();
  };
  // Enter 跳到下一格而不是送出；注音等輸入法選字時的 Enter 不處理
  form.onkeydown = e => {
    if (e.key !== "Enter" || e.target.tagName !== "INPUT" || e.isComposing || e.keyCode === 229) return;
    e.preventDefault();
    const box = e.target.closest(".item");
    if (!box) return;
    if (e.target.matches(".what")) box.querySelector(".grams").focus();
    else if (box.nextElementSibling) box.nextElementSibling.querySelector("input").focus();
    else add(box.parentElement, true);
  };
  form.onsubmit = async e => {
    e.preventDefault();
    for (const x of form.querySelectorAll("[aria-invalid]")) x.removeAttribute("aria-invalid");
    const fail = (msg, el) => {
      $("#error").textContent = msg;
      if (el) { el.setAttribute("aria-invalid", "true"); el.focus(); }
    };
    if (!text(f.name.value)) return fail("請填配方名稱。", f.name);
    const count = Number(f.count.value);
    if (!Number.isInteger(count) || count < 1 || count > 200) return fail("可以做幾份請填 1 到 200 的整數。", f.count);
    const groups = [];
    for (const s of $("#groups").children) {
      const items = [];
      for (const x of s.querySelectorAll(".item")) {
        const a = x.querySelector(".what"), w = x.querySelector(".grams"), n = Number(w.value);
        if (!text(a.value) && !w.value && !w.validity.badInput) continue;
        if (!text(a.value)) return fail("有一行只填了重量，請補上材料名稱。", a);
        if (!(n > 0)) return fail(`請填「${text(a.value)}」的重量，要大於 0 公克。`, w);
        items.push([text(a.value), n]);
      }
      const name = s.querySelector(".group-name");
      if (items.length && !text(name.value)) return fail("請填這組材料的名稱，例如內餡。", name);
      if (items.length) groups.push({ name: name.value, fixed: s.querySelector(".fixed").checked, items });
    }
    if (!groups.length) return fail("請至少填一樣材料和重量。", form.querySelector(".what"));
    const r = clean({
      id: old ? old.id : "my-" + Date.now().toString(36), name: f.name.value, category: f.category.value, art: f.art.value,
      intro: f.intro.value, count, unit: f.unit.value, time: f.time.value, bake: f.bake.value, photo: old?.photo, groups, steps: f.steps.value.split("\n"), tip: f.tip.value,
    });
    const button = form.querySelector(".button");
    $("#error").textContent = "";
    button.disabled = true;
    button.textContent = "存檔中…";
    try {
      await write(r);
    } catch (err) {
      button.disabled = false;
      button.textContent = "存檔";
      return fail(err.message + "剛才輸入的內容還在這一頁。");
    }
    dirty = false;
    location.href = "recipe.html?id=" + encodeURIComponent(r.id);
  };
}
})();
