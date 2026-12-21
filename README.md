# NSSSE 2027 網站

中華民國系統科學與工程研討會（NSSSE 2027）多頁靜態網站，可直接上傳到 GitHub Pages。

## 頁面

| 檔案 | 內容 |
| --- | --- |
| `index.html` | 首頁 |
| `news.html` | 最新資訊 |
| `about.html` | 大會簡介 |
| `host.html` | 主辦單位 |
| `committee.html` | 大會組織 |
| `awards.html` | 獎項 |
| `cfp.html` | 論文徵稿 |
| `submission.html` | 論文投稿 |
| `registration.html` | 論文註冊 |
| `keynote.html` | 主題演講 |
| `agenda.html` | 會議議程 |
| `dates.html` | 重要日程 |
| `sponsor.html` | 招商資訊 |
| `accommodation.html` | 住宿資訊 |
| `transportation.html` | 交通資訊 |
| `contact.html` | 聯絡我們 |

共用檔案：

- `css/style.css`
- `js/main.js`
- `js/news.js`：最新資訊內容，新增或修改消息時編輯這個檔案
- `js/news-render.js`：將最新資訊顯示在首頁與最新資訊頁

## 更新最新資訊

開啟 `js/news.js`，複製一筆消息並貼到清單最上方：

```js
{
  date: "2027-01-10",
  title: "新公告標題",
  content: "公告內容。",
  link: "",
  linkText: ""
},
```

- `date` 是發布日期，沒有日期時填 `""`。
- `link` 可以填站內頁面，例如 `"cfp.html"`，或完整網址。不需要連結時填 `""`。
- 首頁顯示清單最上方的 3 則，`news.html` 顯示全部消息。

原始單頁檔 `nssse2027.html` 保留作為備份，GitHub Pages 首頁會使用 `index.html`。

## 上傳到 GitHub Pages

1. 在 GitHub 建立一個 repository。
2. 將這個資料夾裡的檔案上傳到 repository 根目錄，包含 `index.html`、各內容頁、`css/`、`js/` 與 `.nojekyll`。
3. 開啟 repository 的 **Settings → Pages**。
4. 在 **Build and deployment** 選擇 **Deploy from a branch**。
5. Branch 選擇 `main`，資料夾選擇 `/ (root)`，然後按 **Save**。
6. 發布完成後，網站網址會是 `https://<帳號>.github.io/<repository>/`。

所有頁面連結都使用相對路徑，放在 repository 子路徑下也能正常開啟。

## 本機預覽

在這個資料夾執行：

```bash
python -m http.server 8000
```

然後開啟 `http://localhost:8000/`。也可以直接用瀏覽器開啟 `index.html`。
