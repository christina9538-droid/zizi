# 作品集｜PORTFOLIO

商業設計學系課程作品集，使用原生 HTML、CSS、JavaScript，不需編譯或外部程式套件。

## 開啟與發布
完整解壓縮後，直接開啟根目錄的 index.html。保留七個 HTML 頁面、assets 資料夾與 .nojekyll。GitHub Pages 發布方式見 ASSIGNMENT.md；上傳解壓後的內容，不要上傳 ZIP 本身。

## 內容與功能
- 首頁「作品集 PORTFOLIO」、翻卡作品連結、復古桌面快捷列、時間軸及個人介紹。
- 大一 7 門課程、12 項作品；大二 8 門課程、19 項作品；大三 3 門課程、9 項作品；課外練習 2 組、17 項作品。共 57 項（54 張圖、3 支 MP4）。
- 大三封面為「拔一個美濃」包裝主視覺。同系列作品排序相鄰。
- 各年級使用漸層玻璃資料夾，支援翻卡／縮圖切換、分頁、點擊放大、前後張及 Esc 關閉。
- 三支 H.264 MP4 影片存於本機素材，無需外部影音服務，播放控制可調音量、進度及全螢幕。預設靜音播放，若瀏覽器禁止自動播放可手動點播放鍵。
- 保留動態開關、系統減少動態設定、像素背景、逐字標題、泡泡選單、大嘴吉轉場及返回頂端。

## 修改
| 內容 | 檔案 |
|---|---|
| 個人資料、作品分類、圖片資料 | assets/content.js |
| 版型與頁面文案 | assets/app.js |
| 配色、響應式排版 | assets/styles.css |
| 翻卡、逐字動畫、轉場、返回頂端 | assets/effects.js、assets/tech-text.js |
| 動態背景與選單效果 | assets/dither.js、pixel-fallback.js、shape-grid.js、bubble-menu.js |
| 作品圖與影片 | assets/images/、assets/videos/ |
| 介面字型與授權 | assets/fonts/ |

縮圖統一正方形圓角；燈箱顯示原比例完整作品。為符合容量上限，圖像與影片已最佳化，部分解析度降低；原始素材請另存，不需上傳至 GitHub。
互動以原生 JavaScript 重現 React Bits 參考效果，不需安裝 React。

公開前請確認姓名、學號、生日、電子郵件、LINE ID、個人照及作品內容可否對外公開。
