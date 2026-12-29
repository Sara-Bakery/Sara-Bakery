# Sara Bakery

我的麵包食譜網站。純靜態網頁，不需要安裝或編譯；配方存在 Firebase 的資料庫，要登入才看得到。

- **新增、編輯、刪除配方：** 登入網站後，在「管理配方」或食譜頁操作
- **帳號：** 在 Firebase 的 Authentication 新增，並把 email 加進資料庫規則。規則範本在 `firestore.rules`；真的 email 只填在 Firebase，不要寫進這個公開的存放庫
- **範例食譜：** 在 `recipes.js`，這個檔案是公開的，不要把私人配方寫進去

改了 `app.js`、`config.js`、`recipes.js` 或 `style.css` 之後，把三個 `.html` 裡的 `?v=` 後面換成新的值，瀏覽器才會立刻拿到新版。
