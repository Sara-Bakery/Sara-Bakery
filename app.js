{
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
const pic = r => r.photo ? `<img src="${esc(store.photo(r.photo))}" alt="${esc(r.name)}" loading="lazy">` : art(r.art);

const PEN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20l1-5L16.5 3.5a2 2 0 0 1 3 0l1 1a2 2 0 0 1 0 3L9 19z"/></svg>';
const TABS = { bread: [["home", "食譜"], ["new", "新增"], ["manage", "管理"]], menu: [["m-order", "點餐"], ["m-wish", "許願"], ["m-mine", "紀錄"], ["m-orders", "訂單"], ["m-manage", "管理"]] };
let side = "bread"; // 現在在麵包食譜還是點菜單
const top = (title, tab, lucky) => `<header class="head"><div><nav class="switch" aria-label="切換"><a href="#home"${side === "bread" ? ' aria-current="true"' : ""}>麵包食譜</a><a href="#m-order"${side === "menu" ? ' aria-current="true"' : ""}>點菜單</a></nav><div><h1>${esc(title)}</h1>${lucky ? '<button type="button" class="lucky" id="lucky">隨機幫我選</button>' : ""}</div></div></header><nav class="tabs" aria-label="分頁"><div>${TABS[side].map(([h, t]) => `<a href="#${h}"${h === tab ? ' aria-current="page"' : ""}>${t}</a>`).join("")}</div></nav>`;
const DATA = { dishes: [], orders: [], wishes: [] };
let ALL = [], ready = false, shown = "";
let query = "", cat = "全部";
const drafts = {}; // 還沒存檔的內容，換頁或網頁更新後可以接著寫
const notice = t => { $("#notice").textContent = t; $("#notice").hidden = !t; };
const find = id => ALL.find(r => r.id === id);
const where = () => {
  const h = location.hash.slice(1);
  if (h === "new") return ["edit", ""];
  if (h === "manage") return ["manage", ""];
  if (h === "saving") return ["saving", ""];
  if (h.startsWith("m-")) return ["menu", h.slice(2)];
  if (h.startsWith("edit-")) return ["edit", h.slice(5)];
  if (h.startsWith("r-")) return ["recipe", h.slice(2)];
  return ["home", ""];
};
const missing = () => { $("#app").innerHTML = `${top("找不到這份配方", "")}<main class="wrap"><p>可能已經被刪除了。<a href="#home">回到所有食譜</a></p></main>`; };

const drawGrid = () => {
  const cats = ["全部", ...new Set(ALL.map(r => r.category))];
  if (!cats.includes(cat)) cat = "全部";
  $("#filters").innerHTML = cats.map(c => `<button type="button" aria-pressed="${c === cat}">${esc(c)}</button>`).join("");
  const q = query.trim().toLowerCase();
  const list = ALL.filter(r => (cat === "全部" || r.category === cat) && [r.name, r.intro, ...r.groups.flatMap(g => g.items.map(i => i[0]))].join(" ").toLowerCase().includes(q));
  $("#grid").innerHTML = list.map(r => `<article class="card"><div class="pic">${pic(r)}</div><div><div><h3><a href="#r-${esc(r.id)}">${esc(r.name)}</a></h3><small>${esc(r.category)}</small></div><a class="pen" href="#edit-${esc(r.id)}" aria-label="編輯${esc(r.name)}">${PEN}</a></div></article>`).join("") || (ALL.length ? "<p>找不到符合的食譜，換個關鍵字試試。</p>" : '<p>還沒有配方，按上面的「新增」開始。</p>');
};
const showHome = () => {
  $("#app").innerHTML = `${top("今天烤什麼？", "home", true)}<main class="wrap"><input id="search" type="search" placeholder="搜尋麵包或材料" aria-label="搜尋麵包或材料"><div class="filters" id="filters" role="group" aria-label="分類"></div><div class="grid" id="grid"></div></main>`;
  $("#lucky").onclick = () => { if (ALL.length) location.hash = "r-" + ALL[Math.floor(Math.random() * ALL.length)].id; };
  $("#search").value = query;
  $("#search").oninput = e => { query = e.target.value; drawGrid(); };
  $("#filters").onclick = e => { if (e.target.tagName === "BUTTON") { cat = e.target.textContent; drawGrid(); } };
  drawGrid();
};

const drawRows = () => { $("#rows").innerHTML = ALL.map(r => `<li><div class="pic">${pic(r)}</div><span>${esc(r.name)}<small>${esc(r.category)}</small></span><a class="soft" href="#edit-${esc(r.id)}">編輯</a></li>`).join("") || "<li>還沒有配方。</li>"; };
const showManage = () => {
  $("#app").innerHTML = `${top("管理配方", "manage")}<main class="wrap narrow"><a class="button" href="#new">新增配方</a><ul class="rows" id="rows"></ul></main>`;
  drawRows();
};

const showRecipe = id => {
  const r = find(id);
  if (!r) return missing();
    $("#app").innerHTML = `${top(r.name, "")}<main class="wrap"><section class="show"><div><p>${esc(r.intro)}</p><dl>${[["時間", r.time], ["烘烤", r.bake]].filter(x => x[1]).map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl><div class="own"><a class="button" href="#edit-${esc(r.id)}">編輯</a><button type="button" class="soft" id="delete">刪除</button></div><p id="message" class="error" role="alert"></p></div><div class="pic">${pic(r)}</div></section>
    <div class="cols"><section><h2>材料</h2><div class="amount"><label for="count">我要做</label><button type="button" id="less" aria-label="減少">−</button><input id="count" type="number" min="1" max="200" inputmode="numeric" value="${r.count}"><button type="button" id="more" aria-label="增加">＋</button><span>${esc(r.unit)}</span></div><div id="items"></div></section>
    <section><h2>做法</h2><small>${r.steps.length ? `步驟裡的份數和烤模以 ${r.count} ${esc(r.unit)}為準。` : "還沒有寫步驟。"}</small><ol>${r.steps.map((s, i) => `<li><label><input type="checkbox" id="step${i}"><span>${esc(s)}</span></label></li>`).join("")}</ol>${r.tip ? `<p class="tip">${esc(r.tip)}</p>` : ""}</section></div></main>`;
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
    $("#delete").onclick = e => {
      const b = e.currentTarget;
      if (!b.classList.contains("sure")) {
        b.classList.add("sure");
        b.textContent = "再按一次就刪除";
        setTimeout(() => { b.classList.remove("sure"); b.textContent = "刪除"; }, 5000);
        return;
      }
      send({ op: "delete", id }, r.name, "home");
    };
    draw();
};

// 把配方帶到 GitHub 的新增 issue 頁；按下送出後，GitHub Actions 會存進 data.json
let pending = null; // { rev, kind, id, op, name, back, draft, url, code, long }
const send = async (change, name, back, draft) => {
  change = { kind: "recipes", ...change };
  const rev = Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  const tab = window.open("", "_blank"); // 要在按下的當下就開，之後才開會被瀏覽器擋掉
  pending = { rev, kind: change.kind, id: change.id, ids: change.ids, op: change.op, name, back, draft, ...await store.pack({ ...change, rev }, name) };
  if (tab) { tab.opener = null; if (pending.long) tab.close(); else tab.location.replace(pending.url); }
  location.hash = "saving";
};
const done = () => {
  if (!pending) return false;
  if (pending.op === "clear") return !DATA[pending.kind].some(r => pending.ids.includes(r.id));
  const r = (pending.kind === "recipes" ? ALL : DATA[pending.kind]).find(x => x.id === pending.id);
  return pending.op === "delete" ? !r : r?.rev === pending.rev;
};
const finish = () => {
  const { draft, back } = pending;
  if (draft) delete drafts[draft];
  if (draft === "cart") menu.sent();
  pending = null;
  location.hash = back;
};
const showSaving = () => {
  if (!pending) return void (location.hash = "home");
  $("#app").innerHTML = `${top("還差一步", "")}<main class="wrap narrow"><h2>到 GitHub 按送出</h2><p>「${esc(pending.name)}」已經帶到 GitHub 的頁面${pending.long ? "，但內容太長，要先複製再貼上" : ""}。</p><ol class="plain">${pending.long ? "<li>按「複製內容」，再打開 GitHub。</li><li>把內容貼進最大的那一格。</li>" : ""}<li>在 GitHub 按綠色的 <b>Create</b> 按鈕，第一次可能要先登入。</li>${pending.photo ? "<li>要加照片的話，按 Create 之前先把照片放進內容那一格，等它上傳完。</li>" : ""}<li>回到這一頁。存好後會自動跳轉，通常要等一分鐘左右。</li></ol><p class="own">${pending.long ? '<button type="button" class="button" id="copy">複製內容</button>' : ""}<a class="${pending.long ? "soft" : "button"}" href="${esc(pending.url)}" target="_blank" rel="noopener">打開 GitHub</a><button type="button" class="soft" id="cancel">回去修改</button></p><p id="wait" class="dim" role="status">等待存檔…</p></main>`;
  if (pending.long) $("#copy").onclick = async e => {
    try { await navigator.clipboard.writeText(pending.code); e.target.textContent = "已複製"; } catch { $("#wait").textContent = "瀏覽器不讓網頁複製，請改用另一個瀏覽器。"; }
  };
  $("#cancel").onclick = () => { const { draft, id, back } = pending; pending = null; location.hash = draft === "new" ? "new" : draft?.startsWith("m-") ? draft : draft === "cart" ? "m-cart" : draft ? "edit-" + id : back; };
};
const why = () => "現在讀不到配方，請檢查網路後再試一次。";

const showEdit = id => {
  const old = id ? find(id) : null;
  if (id && !old) return missing();
  $("#app").innerHTML = top(id ? "編輯配方" : "新增配方", id ? "manage" : "new");
  $("#app").append($("#edit-view").content.cloneNode(true));
  const form = $("#edit"), f = form.elements, key = id || "new";
  const row = ([a, w] = ["", ""]) => `<div class="item"><input class="what" aria-label="材料" placeholder="材料" maxlength="40" value="${esc(a)}"><input class="grams" aria-label="公克" placeholder="公克" type="number" min="0" step="any" inputmode="decimal" value="${esc(w)}"><button type="button" class="soft remove" aria-label="刪除這行">×</button></div>`;
  const group = x => `<section class="group"><div class="row"><label>這組的名稱<input class="group-name" list="group-names" maxlength="20" value="${esc(x.name)}"></label><label class="check"><input class="fixed" type="checkbox"${x.fixed ? " checked" : ""}>份量固定，不跟著數量換算</label></div><div class="items">${x.items.map(row).join("")}</div><button type="button" class="soft add">＋ 加材料</button></section>`;
  const blank = name => ({ name, items: [["", ""], ["", ""], ["", ""]] });
  const FIELDS = ["name", "count", "unit", "category", "time", "bake", "intro", "tip"];
  const start = drafts[key] || (old ? { ...old, steps: old.steps.join("\n"), base: JSON.stringify(old) } : { count: 1, art: "toast", steps: "", groups: [blank("麵團")] });
  $("#cats").innerHTML = [...new Set(ALL.map(r => r.category))].map(c => `<option value="${esc(c)}">`).join("");
  $("#arts").insertAdjacentHTML("beforeend", Object.keys(ART).map((k, i) => `<label><input type="radio" name="art" value="${k}" aria-label="插圖 ${i + 1}"${k === start.art ? " checked" : ""}>${art(k)}</label>`).join(""));
  $("#groups").innerHTML = start.groups.map(group).join("");
  for (const k of FIELDS) f[k].value = start[k] ?? "";
  f.steps.value = start.steps;
  let dirty = !!drafts[key], base = start.base, photo = start.photo || "";
  const keep = () => {
    if (!dirty) return;
    const d = { base, photo, addPhoto: f.addPhoto.checked, art: f.art.value, steps: f.steps.value };
    for (const k of FIELDS) d[k] = f[k].value;
    d.groups = [...$("#groups").children].map(s => ({ name: s.querySelector(".group-name").value, fixed: s.querySelector(".fixed").checked, items: [...s.querySelectorAll(".item")].map(x => [x.querySelector(".what").value, x.querySelector(".grams").value]) }));
    drafts[key] = d;
  };
  const drawPhoto = () => {
    $("#photo-view").innerHTML = pic({ photo, art: f.art.value, name: "目前的照片" });
    $("#photo-off").hidden = !photo;
  };
  f.addPhoto.checked = !!start.addPhoto;
  drawPhoto();
  $("#photo-off").onclick = () => { photo = ""; dirty = true; keep(); drawPhoto(); };
  $("#arts").addEventListener("change", drawPhoto);
  const add = (box, focus) => {
    box.insertAdjacentHTML("beforeend", row());
    if (focus) box.lastElementChild.querySelector("input").focus();
  };
  form.oninput = e => {
    dirty = true;
    keep();
    if (e.target.hasAttribute("aria-invalid")) { e.target.removeAttribute("aria-invalid"); $("#error").textContent = ""; }
  };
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
  form.addEventListener("click", () => keep());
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
      id: id ? id : "my-" + Date.now().toString(36), name: f.name.value, category: f.category.value, art: f.art.value,
      intro: f.intro.value, count, unit: f.unit.value, time: f.time.value, bake: f.bake.value, photo, groups, steps: f.steps.value.split("\n"), tip: f.tip.value,
    });
    const now = id && find(id);
    if (id && base && (!now || JSON.stringify(now) !== base)) {
      base = now ? JSON.stringify(now) : "";
      keep();
      return fail(now ? "這份配方剛在別的地方改過。再按一次存檔，會用你這頁的內容蓋過去。" : "這份配方剛在別的地方刪掉了。再按一次存檔，會把它存回來。");
    }
    $("#error").textContent = "";
    dirty = true;
    keep();
    send({ op: "save", id: r.id, value: { ...r, n: old ? old.n : -Date.now() }, addPhoto: f.addPhoto.checked }, r.name, "r-" + r.id, key);
  };
};

const show = () => {
  if (!ready) return;
  const [view, id] = where();
  side = view === "menu" || (view === "saving" && pending && pending.kind !== "recipes") ? "menu" : "bread";
  shown = view === "recipe" ? JSON.stringify(find(id)) : "";
  ({ home: showHome, manage: showManage, saving: showSaving, menu: id => menu.show(id), recipe: showRecipe, edit: showEdit })[view](id);
};
addEventListener("hashchange", () => { show(); scrollTo(0, 0); });

const menu = makeMenu({ $, esc, top, send, drafts, DATA, PEN, notice });
const boot = () => {
  const kept = unsaved.get();
  Object.assign(drafts, kept?.drafts);
  pending = kept?.pending || null;
  menu.restore(kept?.cart);
  unsaved.keep(() => ({ drafts, pending, cart: menu.cart() }));
  store.subscribe(all => {
    notice("");
    ALL = Object.entries(all.recipes || {}).map(([id, v]) => { const r = clean({ ...v, id }); return r && { ...r, n: Number(v.n) || 0, rev: text(v.rev) }; }).filter(Boolean).sort((a, b) => a.n - b.n);
    for (const kind of Object.keys(DATA)) DATA[kind] = Object.entries(all[kind] || {}).map(([id, v]) => { const r = CLEAN[kind]({ ...v, id }); return r && { ...r, rev: text(v.rev), n: Number(v.n) || 0 }; }).filter(Boolean).sort((a, b) => b.n - a.n);
    if (!ready) { ready = true; if (!done()) return show(); }
    if (done()) return finish();
    const [view, id] = where();
    if (view === "home" && $("#grid")) drawGrid();
    if (view === "manage" && $("#rows")) drawRows();
    if (view === "menu") menu.update(id);
    // 正在看的食譜被改了才重畫；編輯中的表單不動
    if (view === "recipe" && JSON.stringify(find(id)) !== shown) show();
  }, e => notice(why(e)));
};
boot();
setInterval(() => { if (pending) store.refresh(); }, 15000);
// 開著訂單或紀錄時，定時看有沒有新的
setInterval(() => { if (!pending && ["#m-orders", "#m-mine"].includes(location.hash)) store.refresh(); }, 90000);
}
