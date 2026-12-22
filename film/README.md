# 短片

`coaster.html`「0050 雲霄飛車」是網站現在用的短片，產生出來的單一檔，不要手改。原始檔在 `D:\ok\money-anim\coaster`，改完在那邊跑 `node build.mjs --zr`，再回這裡跑 `node scripts/gen-precache.mjs`。

`shop.html`「你的 100 萬，還剩幾箱？」是同一頁的第二支，原始檔在 `D:\ok\money-anim\shop`，做法相同。

## 舊短片「你的 100 萬正在沉下去」（網站已不連過來）

`money.html` 是產生出來的單一檔（動畫、配樂、資料都在裡面），不要手改。原始檔在 `D:\ok\money-anim`，改完在那邊跑 `node build.mjs --zr`，再回這裡跑 `node scripts/gen-precache.mjs`。短片故意不放進 `sw.js` 的預先下載清單（網站每次更新都會重抓整份），看過才會存。

3D 使用 [three.js](https://threejs.org)（MIT 授權）；配樂是用程式寫的，沒有外部素材。
