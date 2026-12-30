// 點菜單：點餐、許願、紀錄、訂單、管理。版面和存檔方式與麵包食譜共用（見 app.js 的 top 和 send）。
const makeMenu = ({ $, esc, top, send, drafts, DATA, PEN, notice }) => {
  const STATUS = ["收到囉", "正在做", "可以吃了", "完成"];
  const WISH = ["新許願", "看過了", "已實現"];
  const NAME = "sara-bakery-name";
  let cart = {}, cat = "全部", nameNow = "";
  try { nameNow = localStorage.getItem(NAME) || ""; } catch { }
  const setName = v => { nameNow = v.trim().slice(0, 20); try { localStorage.setItem(NAME, nameNow); } catch { } };
  const fresh = p => p + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
  const when = at => { const d = new Date(at); return isNaN(d) ? "" : `${d.getMonth() + 1}/${d.getDate()} ${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`; };
  const PLATE = '<svg viewBox="0 0 240 180" aria-hidden="true"><ellipse cx="120" cy="152" rx="92" ry="12" fill="#3a1a0a" opacity=".2"/><path d="M36 86h168c0 44-34 66-84 66s-84-22-84-66z" fill="#c9431f"/><path d="M52 104c10 26 34 38 68 38" stroke="#ff9b73" stroke-width="6" fill="none" stroke-linecap="round"/><ellipse cx="120" cy="86" rx="84" ry="20" fill="#fff3dc"/><ellipse cx="120" cy="88" rx="70" ry="13" fill="#f4b43c"/><path d="M92 62q-10-12 0-24t0-24M122 58q-10-12 0-24t0-24M152 62q-10-12 0-24t0-24" stroke="#b8a08c" stroke-width="5" fill="none" stroke-linecap="round" opacity=".7"/></svg>';
  const pic = r => r.photo ? `<img src="${esc(store.photo(r.photo))}" alt="${esc(r.name)}" loading="lazy">` : PLATE;
  const items = o => o.items.map(i => `${i.name} ×${i.qty}`).join("、");
  const total = () => Object.values(cart).reduce((a, b) => a + b, 0);
  const picked = () => DATA.dishes.filter(d => cart[d.id] && !d.off);
  const app = html => { $("#app").innerHTML = html; };

  const drawOrder = () => {
    const open = DATA.dishes.filter(d => !d.off), cats = ["全部", ...new Set(open.map(d => d.category))];
    if (!cats.includes(cat)) cat = "全部";
    $("#filters").innerHTML = open.length ? cats.map(c => `<button type="button" aria-pressed="${c === cat}">${esc(c)}</button>`).join("") : "";
    $("#grid").innerHTML = open.filter(d => cat === "全部" || d.category === cat).map(d => `<article class="card"><div class="pic">${pic(d)}</div><div><div><h3>${esc(d.name)}</h3><small>${esc(d.note || d.category)}</small></div><button type="button" class="add" data-id="${esc(d.id)}" aria-label="加一份${esc(d.name)}${cart[d.id] ? `，已選 ${cart[d.id]} 份` : ""}">${cart[d.id] || "+"}</button></div></article>`).join("");
    $("#empty").hidden = !!open.length;
    $("#bar").hidden = !picked().length;
    $("#sum").textContent = `已選 ${total()} 份`;
  };
  const showOrder = () => {
    app(`${top("今天想吃什麼？", "m-order", true)}<main class="wrap"><div class="filters" id="filters" role="group" aria-label="分類"></div><div class="grid" id="grid"></div><div id="empty"><p>菜單還是空的，先放幾道菜上來。</p><a class="button" href="#m-dish-new">新增菜色</a></div><div class="bar" id="bar"><span id="sum" role="status"></span><a class="button" href="#m-cart">看訂單</a></div></main>`);
    $("#filters").onclick = e => { if (e.target.tagName === "BUTTON") { cat = e.target.textContent; drawOrder(); } };
    $("#grid").onclick = e => { const b = e.target.closest(".add"); if (b) { cart[b.dataset.id] = Math.min(99, (cart[b.dataset.id] || 0) + 1); drawOrder(); } };
    $("#lucky").onclick = () => {
      const open = DATA.dishes.filter(d => !d.off);
      if (!open.length) return;
      const d = open[Math.floor(Math.random() * open.length)];
      cart[d.id] = (cart[d.id] || 0) + 1;
      cat = "全部";
      drawOrder();
      notice(`幫你選了「${d.name}」`);
      setTimeout(() => notice(""), 3000);
    };
    drawOrder();
  };

  const nameField = '<label>你的名字 *<input id="who" maxlength="20" autocomplete="nickname"></label>';
  const PUBLIC = '<p class="dim">送出的內容和名字是公開的，任何人都看得到。</p>';
  const needName = () => { setName($("#who").value); if (nameNow) return true; $("#error").textContent = "請填你的名字。"; $("#who").focus(); return false; };

  const drawCart = () => {
    $("#rows").innerHTML = picked().map(d => `<li><span>${esc(d.name)}</span><div class="qty"><button type="button" class="add" data-id="${esc(d.id)}" data-d="-1" aria-label="少一份${esc(d.name)}">−</button><b>${cart[d.id]}</b><button type="button" class="add" data-id="${esc(d.id)}" data-d="1" aria-label="多一份${esc(d.name)}">+</button></div></li>`).join("") || "<li>還沒有選菜。</li>";
    $("#go").disabled = !picked().length;
  };
  const showCart = () => {
    app(`${top("確認訂單", "m-order")}<main class="wrap narrow"><ul class="rows" id="rows"></ul><form class="form" id="form" novalidate>${nameField}<label>備註<input id="note" maxlength="200" placeholder="例如：不要辣"></label>${PUBLIC}<p id="error" class="error" role="alert"></p><button class="button" id="go">送出訂單</button> <a class="soft" href="#m-order">再加菜</a></form></main>`);
    $("#who").value = nameNow;
    $("#note").value = drafts["cart"]?.note || "";
    $("#note").oninput = e => { drafts["cart"] = { note: e.target.value }; };
    $("#rows").onclick = e => { const b = e.target.closest(".add"); if (!b) return; const n = cart[b.dataset.id] + Number(b.dataset.d); if (n > 0) cart[b.dataset.id] = Math.min(99, n); else delete cart[b.dataset.id]; drawCart(); };
    $("#form").onsubmit = e => {
      e.preventDefault();
      if (!needName() || !picked().length) return;
      const order = { items: picked().map(d => ({ name: d.name, qty: cart[d.id] })), who: nameNow, note: $("#note").value, status: 0, n: Date.now() };
      send({ kind: "orders", op: "save", id: fresh("o-"), value: order }, items(order).slice(0, 60), "m-mine", "cart");
    };
    drawCart();
  };

  const wishCard = (w, boss) => `<article class="box"><h3><span>${esc(w.text)}</span><span class="tag">${WISH[w.status]}</span></h3><p class="dim">${when(w.at)}・${esc(w.who)}</p>${boss ? `<div class="own">${w.status < 1 ? `<button type="button" class="soft" data-wish="${esc(w.id)}" data-to="1">看過了</button>` : ""}${w.status < 2 ? `<button type="button" class="button" data-wish="${esc(w.id)}" data-to="2">已實現</button>` : ""}<button type="button" class="soft" data-wish="${esc(w.id)}" data-to="x">刪除</button></div>` : ""}</article>`;
  const orderCard = (o, boss) => `<article class="box"><h3><span>${esc(items(o))}</span><span class="tag">${STATUS[o.status]}</span></h3><div class="steps">${STATUS.map((s, i) => `<span class="${i <= o.status ? "on" : ""}">${s}</span>`).join("")}</div><p class="dim">${when(o.at)} 下單・${esc(o.who)}</p>${o.note ? `<p>備註：${esc(o.note)}</p>` : ""}${boss ? `<div class="own">${o.status < 3 ? `<button type="button" class="button" data-order="${esc(o.id)}" data-to="${o.status + 1}">${STATUS[o.status + 1]}</button>` : ""}${o.status < 2 ? `<button type="button" class="soft" data-order="${esc(o.id)}" data-to="3">直接完成</button>` : ""}<button type="button" class="soft" data-order="${esc(o.id)}" data-to="x">刪除</button></div>` : ""}</article>`;

  const showWish = () => {
    app(`${top("許願", "m-wish")}<main class="wrap narrow"><form class="form" id="form" novalidate><label>想吃什麼 *<input id="wish" maxlength="200" placeholder="菜單上沒有的也可以"></label>${nameField}${PUBLIC}<p id="error" class="error" role="alert"></p><button class="button">送出許願</button></form><div id="list"></div></main>`);
    $("#who").value = nameNow;
    $("#wish").value = drafts["m-wish"]?.text || "";
    $("#wish").oninput = e => { drafts["m-wish"] = { text: e.target.value }; };
    $("#form").onsubmit = e => {
      e.preventDefault();
      const t = $("#wish").value.trim();
      if (!t) { $("#error").textContent = "請寫下想吃什麼。"; return $("#wish").focus(); }
      if (needName()) send({ kind: "wishes", op: "save", id: fresh("w-"), value: { text: t, who: nameNow, status: 0, n: Date.now() } }, t.slice(0, 60), "m-wish", "m-wish");
    };
    drawWish();
  };
  const drawWish = () => { $("#list").innerHTML = DATA.wishes.map(w => wishCard(w)).join(""); };

  const showMine = () => {
    app(`${top("我的紀錄", "m-mine")}<main class="wrap narrow"><label>名字<input id="who" maxlength="20" placeholder="點餐時填的名字"></label><div id="list"></div></main>`);
    $("#who").value = nameNow;
    $("#who").oninput = e => { setName(e.target.value); drawMine(); };
    drawMine();
  };
  const drawMine = () => {
    const o = DATA.orders.filter(x => x.who === nameNow), w = DATA.wishes.filter(x => x.who === nameNow);
    $("#list").innerHTML = !nameNow ? "<p>填上名字，就會列出你的訂單和許願。</p>" : (o.map(x => orderCard(x)).join("") + w.map(x => wishCard(x)).join("")) || "<p>這個名字還沒有紀錄。</p>";
  };

  const showOrders = () => {
    app(`${top("看訂單", "m-orders")}<main class="wrap narrow" id="list"></main>`);
    $("#list").onclick = e => {
      const b = e.target.closest("button");
      if (!b) return;
      if (b.id === "clear") {
        const ids = DATA.orders.filter(o => o.status === 3).map(o => o.id);
        return send({ kind: "orders", op: "clear", ids }, "已完成的訂單", "m-orders");
      }
      const kind = b.dataset.order ? "orders" : "wishes", id = b.dataset.order || b.dataset.wish, r = DATA[kind].find(x => x.id === id);
      if (!r) return;
      const name = kind === "orders" ? items(r).slice(0, 60) : r.text.slice(0, 60);
      if (b.dataset.to !== "x") return send({ kind, op: "save", id, value: { ...r, status: Number(b.dataset.to) } }, name, "m-orders");
      if (!b.classList.contains("sure")) { b.classList.add("sure"); b.textContent = "再按一次就刪除"; return; }
      send({ kind, op: "delete", id }, name, "m-orders");
    };
    drawOrders();
  };
  const drawOrders = () => {
    const done = DATA.orders.some(o => o.status === 3);
    $("#list").innerHTML = `<div class="own"><h2>訂單</h2>${done ? '<button type="button" class="soft" id="clear">清除已完成</button>' : ""}</div>${DATA.orders.map(o => orderCard(o, true)).join("") || "<p>還沒有訂單。</p>"}<h2>許願</h2>${DATA.wishes.map(w => wishCard(w, true)).join("") || "<p>還沒有許願。</p>"}`;
  };

  const showManage = () => {
    app(`${top("管理菜單", "m-manage")}<main class="wrap narrow"><a class="button" href="#m-dish-new">新增菜色</a><ul class="rows" id="rows"></ul></main>`);
    drawManage();
  };
  const drawManage = () => { $("#rows").innerHTML = DATA.dishes.map(d => `<li><div class="pic">${pic(d)}</div><span>${esc(d.name)}<small>${esc(d.category)}${d.off ? "・暫停供應" : ""}</small></span><a class="soft" href="#m-dish-${esc(d.id)}">編輯</a></li>`).join("") || "<li>還沒有菜色。</li>"; };

  const showDish = id => {
    const old = id === "new" ? null : DATA.dishes.find(d => d.id === id), key = "m-dish-" + id;
    if (id !== "new" && !old) return app(`${top("找不到這道菜", "m-manage")}<main class="wrap"><p>可能已經被刪除了。</p></main>`);
    app(`${top(old ? "編輯菜色" : "新增菜色", "m-manage")}<main class="wrap narrow"><form class="form" id="form" novalidate><label>菜名 *<input id="d-name" maxlength="60"></label><label>分類<input id="d-category" maxlength="20" list="dish-cats" placeholder="其他"></label><label>一句說明<input id="d-note" maxlength="200"></label><label class="check"><input type="checkbox" id="d-addPhoto">存檔時放新照片</label><label class="check"><input type="checkbox" id="d-off">暫停供應，先不放在點餐頁</label><p id="error" class="error" role="alert"></p><div class="own"><button class="button">存檔</button>${old ? '<button type="button" class="soft" id="delete">刪除</button>' : ""}</div></form><datalist id="dish-cats">${[...new Set(["主菜", "湯品", "主食", "甜點飲料", ...DATA.dishes.map(d => d.category)])].map(c => `<option value="${esc(c)}">`).join("")}</datalist></main>`);
    const start = drafts[key] || old || {};
    for (const k of ["name", "category", "note"]) $("#d-" + k).value = start[k] || "";
    for (const k of ["addPhoto", "off"]) $("#d-" + k).checked = !!start[k];
    const value = () => ({ name: $("#d-name").value.trim(), category: $("#d-category").value, note: $("#d-note").value, off: $("#d-off").checked, addPhoto: $("#d-addPhoto").checked });
    $("#form").oninput = () => { drafts[key] = value(); };
    $("#form").onsubmit = e => {
      e.preventDefault();
      const { addPhoto, ...v } = value();
      if (!v.name) { $("#error").textContent = "請填菜名。"; return $("#d-name").focus(); }
      drafts[key] = value();
      send({ kind: "dishes", op: "save", id: old ? id : fresh("d-"), addPhoto, value: { ...v, photo: old?.photo || "", n: old ? old.n : Date.now() } }, v.name, "m-manage", key);
    };
    if (old) $("#delete").onclick = e => {
      if (!e.target.classList.contains("sure")) { e.target.classList.add("sure"); e.target.textContent = "再按一次就刪除"; return; }
      send({ kind: "dishes", op: "delete", id }, old.name, "m-manage");
    };
  };

  const VIEWS = { order: [showOrder, drawOrder], cart: [showCart, drawCart], wish: [showWish, drawWish], mine: [showMine, drawMine], orders: [showOrders, drawOrders], manage: [showManage, drawManage] };
  return {
    show: id => id.startsWith("dish-") ? showDish(id.slice(5)) : (VIEWS[id] || VIEWS.order)[0](),
    update: id => { if (!id.startsWith("dish-")) (VIEWS[id] || VIEWS.order)[1](); }, // 編輯中的菜色不動
    sent: () => { cart = {}; },
    cart: () => cart,
    restore: c => { if (c && typeof c === "object") cart = c; },
  };
};
