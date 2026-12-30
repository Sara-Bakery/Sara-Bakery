// 配方、菜單、訂單和許願都存在 repo 的 data.json。讀：直接從 GitHub 讀最新版。
// 寫：把內容帶到「新增 issue」頁，由 .github/workflows/save.yml 檢查送出的人之後存檔。
const REPO = "Sara-Bakery/Sara-Bakery";
const store = (() => {
  const RAW = `https://raw.githubusercontent.com/${REPO}/HEAD/`;
  let next, fail, shown = "", newest = 0;
  const read = async () => {
    // API 是即時的，但每小時有次數限制；用完就改讀 raw（最多慢五分鐘），再不行讀網站自己的那份
    const sources = [
      [`https://api.github.com/repos/${REPO}/contents/data.json`, { headers: { Accept: "application/vnd.github.raw+json" }, cache: "no-cache" }],
      [RAW + "data.json", { cache: "no-cache" }],
      ["data.json", { cache: "no-cache" }],
    ];
    for (const [url, options] of sources) {
      try {
        const res = await fetch(url, options);
        if (res.ok) return await res.json();
      } catch { }
    }
    throw new Error("offline");
  };
  const load = async () => {
    const turn = ++newest;
    let all;
    try { all = await read(); } catch (e) { if (!shown) fail(e); return; }
    const now = JSON.stringify(all);
    if (turn !== newest || now === shown) return;
    shown = now;
    next(all);
  };
  const refresh = () => { if (next && document.visibilityState === "visible") load(); };
  addEventListener("visibilitychange", refresh);
  addEventListener("online", refresh);
  const base64 = bytes => btoa(Array.from(bytes, b => String.fromCharCode(b)).join("")).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  return {
    refresh,
    photo: path => RAW + path,
    subscribe(onNext, onFail) { next = onNext; fail = onFail; load(); },
    // 壓縮後放進網址；太長就請對方自己貼上
    async pack(change, name) {
      const bytes = new TextEncoder().encode(JSON.stringify(change));
      let data;
      try { data = "z" + base64(new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(new CompressionStream("deflate-raw"))).arrayBuffer())); } catch { data = "j" + base64(bytes); }
      const code = `${change.addPhoto ? "把照片放在這一行下面：\n\n\n\n" : ""}直接按下面的 Create 就會存檔，這段代碼不要改。\n\n<!-- sara:${data} -->`;
      const page = `https://github.com/${REPO}/issues/new?title=${encodeURIComponent(`${{ save: "存", delete: "刪除", clear: "清除" }[change.op]}${{ recipes: "配方", dishes: "菜色", orders: "訂單", wishes: "許願" }[change.kind]}：${name}`)}`;
      const url = `${page}&body=${encodeURIComponent(code)}`;
      return url.length < 7000 ? { url, photo: !!change.addPhoto } : { url: page, code, long: true, photo: !!change.addPhoto };
    },
  };
})();
// 還沒存檔的內容留在這個分頁，重新整理後可以接著寫
const unsaved = {
  get: () => { try { return JSON.parse(sessionStorage.getItem("drafts")); } catch { return null; } },
  keep: read => addEventListener("pagehide", () => { try { sessionStorage.setItem("drafts", JSON.stringify(read())); } catch { } }),
};
