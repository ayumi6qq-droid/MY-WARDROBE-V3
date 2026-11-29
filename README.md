# MY WARDROBE V3.1｜GitHub Pages iPhone 離線 PWA

更新既有 MY-WARDROBE-V3 儲存庫，不必建立新網站。43 組長褲 / 86 張 A/B、5 組短褲。原有 PWA 圖示、網址、scope、manifest id 保持不變。

## 更新方式
1. 解壓 ZIP，將 index.html、sw.js、manifest.webmanifest、README.md 上傳至既有儲存庫 main 根目錄，同一個 commit 覆蓋同名檔案。ZIP 也包含原版圖示與 .nojekyll，可一併上傳；保留原有 icons/。
2. 等 GitHub Pages 部署成功後，使用原本的 Pages 網址連網開啟，確認畫面 V3.1、長褲 43 組。
3. iPhone 從原有主畫面圖示連網開啟，重新開啟一次，待新版快取安裝完成。飛航模式且關閉 Wi-Fi，完全退出 Web App，再開啟，檢查 V3.1 與穿搭功能。
4. 若仍顯示 V3，先確認部署完成，再連網重開；必要時清除此站 Safari 網站資料並重新加入主畫面（此操作會清掉舊離線快取）。

## 注意
- Cache name: my-wardrobe-v3-20261129-r2。往後更新時需同步修改快取版本。
- 外部商品連結需網路。iOS 仍可能清除離線快取。公開 GitHub Pages 內嵌資料可供訪客讀取。
- 此包源自使用者提供的 V3.1 Google Sites HTML，僅調整 GitHub/PWA 接入；不重畫、不改穿搭資料。
