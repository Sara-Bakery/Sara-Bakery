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

// 在網站上輸入的配方存在 repo 的 my-recipes.json，格式和 recipes.js 相同，所有人都看得到。
// 存檔要用 GitHub 金鑰，金鑰只存在輸入它的那個瀏覽器，不會寫進網站。
const FILE = "https://api.github.com/repos/Sara-Bakery/Sara-Bakery/contents/my-recipes.json";
const BLOBS = "https://api.github.com/repos/Sara-Bakery/Sara-Bakery/git/blobs";
const KEY = "sara-bakery-github-key";
const getKey = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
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
const api = async (key, url, method = "GET", body) => {
  let res;
  try {
    res = await fetch(url, { method, cache: "no-store", body: body && JSON.stringify(body), headers: { Accept: "application/vnd.github+json", Authorization: `Bearer ${key}` } });
  } catch { throw new Error("連不到 GitHub，請檢查網路再試一次。"); }
  if (res.ok) return res.json();
  const msg = {
    401: "金鑰無效或已過期，請重新設定金鑰。",
    403: "金鑰沒有寫入權限，或 GitHub 暫時限制存取。請確認金鑰有選 Sara-Bakery，權限是 Contents: Read and write。",
    404: "金鑰看不到 Sara-Bakery 這個存放庫，請確認建立金鑰時有選到它。",
  }[res.status] || `GitHub 沒有接受（代碼 ${res.status}），請稍後再試。`;
  throw Object.assign(new Error(msg), { status: res.status });
};
// 讀出目前的配方檔；檔案壞掉時丟出錯誤，避免之後存檔把它蓋掉
const read = async key => {
  const file = await api(key, FILE);
  let list;
  try { list = JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(file.content), c => c.charCodeAt(0)))); } catch { }
  if (!Array.isArray(list)) throw new Error("網站上的配方檔 my-recipes.json 格式壞了，為了不蓋掉資料，先不存檔。");
  return { list, sha: file.sha };
};
// 每次都先讀最新內容再改；剛好有別的裝置同時存檔（409）就重讀再試
const commit = async (message, change) => {
  for (let tries = 0; ; tries++) {
    const { list, sha } = await read(getKey());
    const bytes = new TextEncoder().encode(JSON.stringify(change(list), null, 2) + "\n");
    let content = "";
    for (const b of bytes) content += String.fromCharCode(b);
    try { return await api(getKey(), FILE, "PUT", { message, content: btoa(content), sha }); } catch (e) {
      if (e.status !== 409 || tries >= 2) throw e;
    }
  }
};

(async () => {
let mine = [], problem = "";
if (getKey()) try { mine = (await read(getKey())).list; } catch (e) { problem = e.message; }
if (!getKey() || problem) try {
  const res = await fetch("my-recipes.json", { cache: "no-cache" });
  mine = res.ok ? await res.json() : [];
} catch { }
mine = (Array.isArray(mine) ? mine : []).map(clean).filter(Boolean);
// 改過的範例和原本的 id 相同，會取代 recipes.js 裡的那份
const isExample = r => RECIPES.some(x => x.id === r.id);
const ALL = [...mine.filter(r => !isExample(r)), ...RECIPES.map(r => mine.find(x => x.id === r.id) || r)];
const isMine = r => mine.includes(r);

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
  $("#new").hidden = !getKey();
  $("#message").textContent = problem;
}

if ($("#recipe")) {
  const r = ALL.find(x => x.id === new URLSearchParams(location.search).get("id"));
  if (!r) $("#recipe").innerHTML = `<div class="wrap"><h1>找不到這份食譜</h1><p><a href="index.html">回到所有食譜</a></p></div>`;
  else {
    document.title = `${r.name}｜Sara Bakery`;
    $("#recipe").innerHTML = `<section class="intro"><div><h1>${esc(r.name)}</h1><p>${esc(r.intro)}</p><dl>${[["時間", r.time], ["烘烤", r.bake]].filter(x => x[1]).map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>${getKey() ? `<div class="own"><a class="button" href="edit.html?id=${encodeURIComponent(r.id)}">編輯</a>${isMine(r) ? `<button type="button" class="soft" id="delete">${isExample(r) ? "還原成範例" : "刪除"}</button>` : ""}</div><p id="message" class="error" role="alert"></p>` : ""}</div><div class="pic">${pic(r)}</div></section>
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
    if ($("#delete")) $("#delete").onclick = async e => {
      if (!confirm(isExample(r) ? `要放棄「${r.name}」的修改，還原成原本的範例嗎？` : `要從網站上刪除「${r.name}」嗎？`)) return;
      e.target.disabled = true;
      $("#message").textContent = "";
      try {
        await commit(`${isExample(r) ? "還原範例" : "刪除配方"}：${r.name}`, list => list.filter(x => x?.id !== r.id));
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
  const showKey = () => { $("#setup").hidden = !!getKey(); form.hidden = !getKey(); $("#forget").hidden = !getKey(); };
  showKey();
  $("#loading")?.remove();
  $("#key-error").textContent = problem;
  if (problem) { $("#setup").hidden = false; form.hidden = true; }
  $("#setup").onsubmit = async e => {
    e.preventDefault();
    const key = $("#key").value.trim(), button = e.submitter || $("#setup .button");
    if (!key) return void ($("#key-error").textContent = "請貼上金鑰。");
    button.disabled = true;
    $("#key-error").textContent = "";
    try {
      await read(key);
      // 建一個沒有人引用的 blob，不會改到網站，只用來確認金鑰能寫入
      await api(key, BLOBS, "POST", { content: "key check", encoding: "utf-8" });
      try { localStorage.setItem(KEY, key); } catch { throw new Error("瀏覽器不允許儲存金鑰。如果正在用無痕模式，請改用一般視窗。"); }
      location.reload();
    } catch (err) {
      $("#key-error").textContent = err.message;
      button.disabled = false;
    }
  };
  $("#forget").onclick = () => {
    if (!confirm("要移除這台裝置上的金鑰嗎？網站上的配方不會受影響。")) return;
    localStorage.removeItem(KEY);
    location.reload();
  };
  $("#existing").hidden = !getKey() || !!problem || !!id;
  $("#pick").innerHTML = ALL.map(r => `<a class="soft" href="edit.html?id=${encodeURIComponent(r.id)}">${esc(r.name)}</a>`).join("");
  if (id && !old && !problem && getKey()) {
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
      await commit(`${old ? "修改" : "新增"}配方：${r.name}`, list => list.some(x => x?.id === r.id) ? list.map(x => x?.id === r.id ? r : x) : [r, ...list]);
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
