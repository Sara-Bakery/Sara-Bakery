// 整理和檢查一筆資料。網頁和 .github/save-recipe.mjs 共用。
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
    id: text(r.id), name: text(r.name), category: text(r.category) || "其他", art: ["toast", "shio", "bagel", "cinnamon", "focaccia", "boule"].includes(r.art) ? r.art : "toast", photo: /^photos\/[\w-]+\.jpg$/.test(text(r.photo)) ? text(r.photo) : "",
    intro: text(r.intro), count, unit: text(r.unit) || "個", time: text(r.time), bake: text(r.bake),
    groups, steps: (Array.isArray(r.steps) ? r.steps : []).map(text).filter(Boolean), tip: text(r.tip),
  };
};
const short = (v, n) => text(v).slice(0, n);
const CLEAN = {
  recipes: clean,
  dishes: r => short(r?.name, 60) ? { id: text(r.id), name: short(r.name, 60), category: short(r.category, 20) || "其他", note: short(r.note, 200), photo: /^photos\/[\w-]+\.jpg$/.test(text(r.photo)) ? text(r.photo) : "", off: !!r.off } : null,
  orders: r => {
    const items = (Array.isArray(r?.items) ? r.items : []).slice(0, 50).map(i => ({ name: short(i?.name, 60), qty: Math.min(99, Math.floor(Number(i?.qty)) || 0) })).filter(i => i.name && i.qty > 0);
    return items.length ? { id: text(r.id), items, who: short(r.who, 20), note: short(r.note, 200), at: short(r.at, 30), status: [0, 1, 2, 3].includes(r.status) ? r.status : 0 } : null;
  },
  wishes: r => short(r?.text, 200) ? { id: text(r.id), text: short(r.text, 200), who: short(r.who, 20), at: short(r.at, 30), status: [0, 1, 2].includes(r.status) ? r.status : 0 } : null,
};
if (typeof module !== "undefined") module.exports = { CLEAN };
