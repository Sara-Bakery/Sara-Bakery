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

if ($("#grid")) {
  $("#hero").innerHTML = ["boule", "toast", "cinnamon", "shio", "bagel"].map(art).join("");
  const cats = ["全部", ...new Set(RECIPES.map(r => r.category))];
  let cat = "全部";
  $("#filters").innerHTML = cats.map(c => `<button type="button" aria-pressed="${c === cat}">${esc(c)}</button>`).join("");
  const draw = () => {
    const q = $("#search").value.trim().toLowerCase();
    const list = RECIPES.filter(r => (cat === "全部" || r.category === cat) &&
      [r.name, r.intro, ...r.groups.flatMap(g => g.items.map(i => i[0]))].join(" ").toLowerCase().includes(q));
    $("#grid").innerHTML = list.map(r => `<a class="card" href="recipe.html?id=${encodeURIComponent(r.id)}"><div class="pic">${pic(r)}</div><h3>${esc(r.name)}</h3><p>${esc(r.intro)}</p><small>${r.count} ${esc(r.unit)}・${esc(r.time)}</small></a>`).join("") || "<p>找不到符合的食譜，換個關鍵字試試。</p>";
  };
  $("#filters").onclick = e => {
    if (e.target.tagName !== "BUTTON") return;
    cat = e.target.textContent;
    for (const b of $("#filters").children) b.setAttribute("aria-pressed", b === e.target);
    draw();
  };
  $("#search").oninput = draw;
  draw();
}

if ($("#recipe")) {
  const r = RECIPES.find(x => x.id === new URLSearchParams(location.search).get("id"));
  if (!r) $("#recipe").innerHTML = `<div class="wrap"><h1>找不到這份食譜</h1><p><a href="index.html">回到所有食譜</a></p></div>`;
  else {
    document.title = `${r.name}｜Sara Bakery`;
    $("#recipe").innerHTML = `<section class="intro"><div><h1>${esc(r.name)}</h1><p>${esc(r.intro)}</p><dl><div><dt>時間</dt><dd>${esc(r.time)}</dd></div><div><dt>烘烤</dt><dd>${esc(r.bake)}</dd></div></dl></div><div class="pic">${pic(r)}</div></section>
    <div class="wrap cols"><section><h2>材料</h2><div class="amount"><label for="count">我要做</label><button type="button" id="less" aria-label="減少">−</button><input id="count" type="number" min="1" max="200" inputmode="numeric" value="${r.count}"><button type="button" id="more" aria-label="增加">＋</button><span>${esc(r.unit)}</span></div><div id="items"></div></section>
    <section><h2>做法</h2><small>步驟裡的份數和烤模以 ${r.count} ${esc(r.unit)}為準。</small><ol>${r.steps.map((s, i) => `<li><label><input type="checkbox" id="step${i}"><span>${esc(s)}</span></label></li>`).join("")}</ol>${r.tip ? `<p class="tip">${esc(r.tip)}</p>` : ""}<button type="button" class="button" id="print">列印食譜</button></section></div>`;
    const g = n => (n < 10 ? Math.round(n * 10) / 10 : Math.round(n)) + " g";
    const draw = () => {
      const n = Math.min(200, Math.max(1, Math.round(+$("#count").value) || 1)), k = n / r.count;
      const dough = r.groups.filter(x => x.name === "麵團" || x.name === "湯種").flatMap(x => x.items).reduce((a, i) => a + i[1], 0) * k;
      $("#items").innerHTML = r.groups.map(x => `<h3>${esc(x.name)}${x.fixed ? "（固定份量）" : ""}</h3><ul>${x.items.map(([a, w]) => `<li><span>${esc(a)}</span><b>${g(x.fixed ? w : w * k)}</b></li>`).join("")}</ul>`).join("") + `<p class="total">麵團總重 ${g(dough)}，每${esc(r.unit)}約 ${g(dough / n)}</p>`;
      return n;
    };
    $("#count").oninput = draw;
    $("#count").onchange = () => { $("#count").value = draw(); };
    const step = d => { $("#count").value = draw() + d; $("#count").value = draw(); };
    $("#less").onclick = () => step(-1);
    $("#more").onclick = () => step(1);
    $("#print").onclick = () => print();
    draw();
  }
}
