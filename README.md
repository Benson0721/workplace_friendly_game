# 友善職場知識挑戰

獨立的 React + TypeScript 平板答題遊戲，題庫依主辦方提供的「桃機活力嘉年華 友善職場題庫」建立。從 20 題中抽 3 題，連續答對三題通關；答錯重新抽題。

## 本機開發

安裝 Node.js 後，在本資料夾執行：

```powershell
corepack pnpm install
corepack pnpm dev
```

瀏覽終端機顯示的本機網址。正式建置執行 `corepack pnpm build`，產物放在 `dist/`。可用 `corepack pnpm test` 執行題庫與遊戲規則測試。

## iPad 離線使用

本專案提供 GitHub Actions 發布 GitHub Pages 的設定。將 repository 的 **Settings → Pages → Source** 設為 **GitHub Actions** 後，推送至 `master` 會執行測試、建置與部署。預期網址為 `https://benson0721.github.io/workplace_friendly_game/`，實際網址與部署狀態以 GitHub Pages 為準。

在 iPad 的 Safari 開啟 HTTPS 網址並加入主畫面；第一次安裝與預先快取時需連線，之後從主畫面開啟可離線遊玩。安裝、音效及離線檢查步驟請見 [iPad 安裝與檢查](docs/PWA_IPAD_RUNBOOK.md)。未來若與其他遊戲整合，應使用不同的網址路徑與 PWA 範圍。

題庫位於 `src/questions.ts`。目前不計時、不儲存答題紀錄，音效開關會保存在裝置中。
