# 修改與交接說明

## 修改作品與資料
開啟 assets/content.js，可直接調整 profile 個人資料及 chapters 年級列表。
每門課程的 works 項目有 id、title、category、cover、images。大一與大二用 work() 和 img() 輔助函數建構，新增時仿照現有格式：

```js
work('new-project','課名', [
  img('year1','照片檔名.webp','照片說明')
])
```

大三的作品可在 year3 陣列新增：
```js
work('new-project','課名',[img('year3','照片檔名.webp','照片說明')])
```

請先在 assets/images 建立 year3 或 practice 資料夾，放入所需圖片。可另外新增 summary 或 sections 作為說明，若沒有即不顯示。每個分類內 id 不得重複。
分類的 cover 為首頁時間軸縮圖，可填入該類別代表照片的相對路徑。

## 修改外觀與動畫
- assets/styles.css 最前方 :root 為原站四色配色；最末段為本次新增效果及 RWD。
- assets/effects.js 為彈跳卡片、逐字標題、頁面轉場、回到頂端互動；引用於各 HTML 頁面。
- 替換轉場圖：將透明背景圖片存入 assets/images/transition-mascot.webp。
- 首頁底圖：替換 assets/images/apple-background.webp。
- 本版維持原生 JavaScript，依提供的 React Bits 效果重現關鍵互動，未引入 React 或 npm。首頁 TechText 畫布效果由 assets/tech-text.js 控制。

## 檢查及發布
本網站可直接以瀏覽器開啟，也可發布到 GitHub Pages。發布前測試各年級、作品燈箱、泡泡選單、轉場、動態開關及返回頂端。若更新沒有出現，可嘗試強制重新整理（Ctrl+F5）。

## 動態作品
影片存放在 assets/videos/；作品資料可使用 video(year, file, poster, alt) 建立。使用 H.264/AAC MP4，縮圖預設靜音循環並在離開可視範圍時暫停；點擊影片開啟有播放控制的燈箱。

所有作品預覽使用統一圓角 1:1 正方形，縮圖置中裁切，燈箱內保持原圖或影片比例。每個課程的單張、多張作品使用相同卡片尺寸。

復古資料夾：每個年級內以課程建立資料夾，點開後在獨立視窗顯示原本 BounceCards 互動，點選作品開啟原比例燈箱。所有圖片與影片路徑仍由 content.js 管理。
首頁中文主標使用原本的黑色粗體，保留逐字動畫。選單、頁面標題、資料夾名稱等使用 Cubic 11（俐方體 11 號）的官方繁體中文字型，長段內文則用 Noto Sans CJK TC。字型皆由本機載入，不依賴外部字型服務；授權在 assets/fonts。大三已新增包裝、行銷及插畫設計資料夾。

## 網頁設計案例與本版的設計方法
- [AeroOS](https://www.framer.com/marketplace/templates/aeroos/)：早期桌面透明質感，將漸層集中於導覽、資料夾及視窗標題列。
- [Floppy](https://dribbble.com/shots/27854759-Floppy-Retro-OS-Portfolio-Free-Framer-Template)：檔案瀏覽器和像素介面標題，將課程資料夾、彈窗和狀態列組成一致元件；內文採普通黑體。
- [Via’s Portfolio](https://webwizards.substack.com/p/011-vias-portfolio)：復古像素元素和個人作品結合，以字型和動畫點綴而非改動創作本身。
- [UMA/design farm](https://www.sqrap.com/sites/umamu.jp)：作品主導的配色和留白，時間軸使用一致的正方形預覽網格，點擊仍顯示原作品。
- [Cubic 11 俐方體 11 號原始專案](https://github.com/ACh-K/Cubic-11)：本版直接嵌入原始字型（轉換為 WOFF）、保留其授權，並檢查現有中文內容字元均有對應字形。
以上為排版、字型分工和介面質感參考；並非複製案例素材或現成版型。

## 玻璃桌面風格參考
- [Alicja’s Desktop](https://www.cssdesignawards.com/sites/alicjas-desktop/47303/)：檔案操作與桌面介面。
- [Poolside FM](https://onepagelove.com/poolside-fm)：復古介面、玻璃高光。
- [Awwwards Mobile Excellence Guidelines](https://www.awwwards.com/mobile-excellence-guidelines.pdf)：點擊區域、縮圖與延遲載入。
以上僅為設計參考，不複製版型。委託作品保持原浮水印；印刷卡依使用者確認保留原圖。
各頁包含 CSP 與 no-referrer；本地素材路徑及動態文字經過白名單和輸出處理。僅屬靜態前端基礎安全檢查，非完整滲透測試。

## 2026/12/24 版：作品補齊與容量優化
- 收錄 57 項作品（大一 12、大二 19、大三 9、課外 17），含原有三支影片。大三首頁封面使用「拔一個美濃」包裝主視覺。
- 同系列作品依封面／內頁、實體／宣傳圖等順序連續排列；GACHA! 與日時光飲料盒各保留相鄰兩張，並置於編排設計的同一翻卡頁。課外角色設定四張同頁。
- 選單、關於我、年級及桌面快捷鍵統一柔色漸層玻璃框。
- 壓縮為 WebP、H.264/AAC MP4，部分圖像及影片解析度降低但比例維持，不刪減作品或移除浮水印。原始素材請另外保存。燈箱顯示完整原比例、不裁切。

## 2026/12/24 繳交前手機與播放檢查
- 以 Chrome 實測手機／平板視窗、所有年級、關於我、資料夾、翻卡及縮圖、系列排序、圖片燈箱與三支 MP4 的實際播放。
- 修正窄螢幕時間軸英文標籤溢位；手機彈窗固定起點並以淡入取代位移，資料夾視窗標題列固定於頂部，縮圖捲動時可關閉，導覽及視窗按鈕具較大的點擊區域。
- 修正快速切換與關閉視窗時的延遲事件、選單狀態及轉場計時；關閉影片時即刻停止播放。
- ZIP 內容平鋪於根目錄，適合 GitHub Pages 子路徑，包含 .nojekyll。沒有額外的 npm、建置步驟或外部影音依賴。
- 模擬手機視窗不等於實體 iOS Safari／Android Chrome 測試；正式 GitHub 網址發布後仍應開一遍確認。
