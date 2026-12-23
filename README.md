# 康健查核 — AI 樂齡健康守護

為樂齡長輩與家人打造的 AI 健康查核助手，提供網路健康訊息查核、藥袋拍照辨識、官方衛教資料庫連結與大字體善意圖卡製作分享功能。

> **線上部署位址（GitHub Pages）**：啟用 GitHub Pages 後，站台網址為 `https://minxunei1003.github.io/-/`

---

## 功能特色

- **首頁（Home）**：健康小幫手互動提醒、四大專區快速入口、今日熱門健康謠言破解輪播。
- **網路資料貼上查核（Paste Check）**：支援貼上 LINE 訊息、上傳截圖、語音輸入與 AI 即時查核（需啟動後端與 `GEMINI_API_KEY`）。
- **如何用藥查核（Med Check）**：內建常見處方藥範例快速查詢，並支援拍攝藥袋／藥盒進行 AI 辨識。
- **專業資料查核（Pro Database）**：收錄衛生福利部國健署、食藥署闢謠專區、健康九九+、台灣事實查核中心連結與實證主題篩選。
- **正確圖文製作分享（Share Card）**：自訂底色、標題、內文與善意轉傳話術，支援一鍵複製分享與 Canvas 匯出 PNG 圖卡。
- **無障礙友善**：大字體設計、高對比配色與 Web Speech API 語音朗讀功能。

---

## 技術架構

| 類別 | 技術 |
| --- | --- |
| 前端框架 | React 19 + TypeScript 7 |
| 建置工具 | Vite 8 |
| 樣式系統 | Tailwind CSS v4 (`@tailwindcss/vite`) |
| 後端服務 | Express 4 + `tsx` |
| AI 服務 | Google Gemini API (`@google/genai`) |
| CI/CD 部署 | GitHub Actions → GitHub Pages |

### 專案目錄結構

```text
.
├── .github/
│   └── workflows/
│       └── deploy.yml        # GitHub Actions CI 與 GitHub Pages 自動部署流程
├── public/
│   ├── icons/                # iOS / Android PWA App 圖示（180 / 192 / 512px）
│   ├── images/               # 本機壓縮插圖（Logo、吉祥物、專區插圖、藥品與早安圖卡）
│   ├── manifest.webmanifest  # PWA 安裝設定檔（支援 iOS / Android 主畫面安裝）
│   └── sw.js                 # Service Worker（快取靜態資源，支援離線載入）
├── src/
│   ├── components/           # 各頁面與共用 UI 元件
│   ├── data/                 # 範例謠言、常用藥物與官方網站資料
│   ├── types/                # TypeScript 型別定義
│   ├── utils/                # 語音朗讀/輸入、Canvas 圖卡匯出工具
│   ├── App.tsx               # 主應用程式與頁面切換
│   ├── index.css             # Tailwind v4 主題與全域樣式
│   └── main.tsx              # React 入口檔
├── .env.example              # 環境變數範本（不含真實金鑰）
├── .gitignore                # Git 忽略清單（排除暫存、建置產物、隱私金鑰）
├── index.html                # HTML 入口檔
├── package.json              # 專案套件與指令設定
├── package-lock.json         # 鎖定套件版本（供 npm ci 使用）
├── server.ts                 # Express 後端伺服器（整合 Vite middleware 與 AI API）
├── tsconfig.json             # TypeScript 設定
└── vite.config.ts            # Vite 設定（支援 VITE_BASE_PATH 動態子路徑）
```

---

## 環境需求

- **Node.js**：`>= 20.0.0`（GitHub Actions 使用 Node.js `22`）
- **npm**：隨 Node.js 內建

---

## 本機安裝與啟動

### 1. 安裝套件

```bash
npm install
```

> 若在 CI 環境或要確保與 `package-lock.json` 完全一致，請使用 `npm ci`。

### 2. 設定環境變數（選用，僅 AI 即時查核功能需要）

複製範本建立 `.env` 檔案，並填入您的 Gemini API 金鑰：

```bash
cp .env.example .env
```

編輯 `.env`：

```env
GEMINI_API_KEY="你的_GEMINI_API_KEY"
APP_URL="http://localhost:3000"
```

> ⚠️ **安全性提醒**：`.env` 已列入 `.gitignore`，請勿將真實 API 金鑰提交至 GitHub。

### 3. 啟動開發伺服器

```bash
# 完整模式（Express 後端 + Vite 前端，預設 http://localhost:3000）
npm run dev

# 純前端模式（僅啟動 Vite 前端，不含 /api/* 後端端點）
npm run dev:client
```

### 4. 型別檢查與正式建置

```bash
# TypeScript 型別檢查
npm run lint

# 正式建置前端靜態檔至 dist/
npm run build

# 本機預覽 dist/ 建置結果
npm run preview
```

---

## `package.json` 指令一覽

| 指令 | 說明 |
| --- | --- |
| `npm run dev` | 使用 `tsx server.ts` 啟動開發伺服器（Express + Vite middleware） |
| `npm run dev:client` | 僅啟動 Vite 前端開發伺服器 |
| `npm run build` | 使用 `vite build` 編譯前端靜態檔至 `dist/` |
| `npm run preview` | 預覽 `dist/` 正式建置成品 |
| `npm start` | 啟動 Express 伺服器（搭配 `NODE_ENV=production` 可同時託管 `dist/`） |
| `npm run lint` / `npm run typecheck` | 執行 `tsc --noEmit` 進行 TypeScript 型別檢查 |
| `npm run clean` | 清除 `dist/` 與 `server.js` 建置產物 |

---

## GitHub Actions 自動部署設定（GitHub Pages）

本專案已於 [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) 建立完整的 CI/CD 工作流程。

### 流程說明

- **觸發時機**：
  - `push` 至 `main` 分支：執行型別檢查、建置並自動部署至 GitHub Pages。
  - `pull_request` 至 `main` 分支：僅執行型別檢查與建置驗證，不觸發部署。
  - `workflow_dispatch`：支援於 GitHub Actions 頁面手動觸發部署。
- **子路徑自動適配**：
  - 工作流程會依據 Repository 名稱自動設定 `VITE_BASE_PATH`（本專案為 `/-/`），避免 GitHub Pages 子路徑下靜態資源載入失敗。
  - 建立 `dist/.nojekyll` 避免 GitHub Pages 以 Jekyll 忽略底線開頭檔案。
- **權限與併發控制**：
  - 採用最小權限原則（全域 `contents: read`，僅 `deploy` job 授與 `pages: write` 與 `id-token: write`）。
  - 設定 `concurrency` 避免多次部署衝突。

### 首次部署啟用步驟

1. 將本次變更（包含 `package.json`、`package-lock.json`、`vite.config.ts`、`.gitignore`、`.github/workflows/deploy.yml`、`README.md`）推送至 GitHub `main` 分支。
2. 前往 GitHub Repository 頁面 → **Settings** → **Pages**。
3. 在 **Build and deployment** → **Source** 選擇 **GitHub Actions**。
4. 前往 **Actions** 頁籤，確認 `CI & Deploy to GitHub Pages` 執行完成，即可開啟上方部署網址。

### 靜態部署與 AI 後端說明

GitHub Pages 屬於**純靜態網站託管**，因此：

- **可直接使用**：首頁、謠言破解輪播、專業資料庫查詢與篩選、常用藥品範例查核、語音朗讀／輸入、善意圖卡編輯與 PNG 下載。
- **需搭配後端伺服器**：即時 AI 查核（`/api/verify-rumor`）與藥袋照片即時辨識（`/api/check-medication`）依賴 `server.ts` 與 `GEMINI_API_KEY`。若需於正式環境啟用，請將 `server.ts` 部署至支援 Node.js 的服務（如 Google Cloud Run、Render、Railway 或 Zeabur），並於平台後台設定 `GEMINI_API_KEY` 與 `NODE_ENV=production`。**請勿將金鑰直接放入前端環境變數或 GitHub Pages。**

---

## `.gitignore` 設計說明

[`.gitignore`](.gitignore) 已涵蓋以下分類，避免誤傳不必要的檔案與敏感資訊：

1. **套件依賴與快取**：`node_modules/`、`.npm/`、`.pnpm-store/`、`.yarn/*` 等。
2. **建置產物與暫存快取**：`dist/`、`dist-ssr/`、`build/`、`server.js`、`.vite/`、`.cache/`、`*.tsbuildinfo`。
3. **環境變數與隱私／金鑰檔**：`.env`、`.env.*`、`*.pem`、`*.key`、`*.cert`、`*.p12`、`secrets/`、`service-account*.json`、`credentials*.json`（保留 `!.env.example` 與 `!.env.template`）。
4. **日誌與測試報表**：`logs/`、`*.log`、`coverage/`、`test-results/`、`playwright-report/`。
5. **暫存與備份檔**：`tmp/`、`temp/`、`*.tmp`、`*.bak`、`*.swp`、`*~`。
6. **作業系統與編輯器設定**：`.DS_Store`、`._*`、`Thumbs.db`、`.vscode/*`（保留 `!.vscode/extensions.json`）、`.idea/`、`*.local`。

---

## iOS / Android 手機安裝成 App（PWA）

本專案已支援 **PWA（Progressive Web App）**，學生與長輩無需透過 App Store 或 Google Play，掃描 QR Code 後即可直接安裝到手機桌面，享有全螢幕獨立視窗體驗：

- **iOS（iPhone / iPad）**：使用 **Safari** 開啟網址 → 點擊底部「分享」圖示 → 選擇 **「加入主畫面」** → 點擊「新增」。
- **Android**：使用 **Chrome** 開啟網址 → 點擊右上角「⋮」選單 → 選擇 **「安裝應用程式」** 或 **「加到主畫面」**。

> **小提醒**：PWA 安裝與離線快取功能需在 `https://` 網址下啟用（GitHub Pages、Render、Zeabur、Cloudflare Tunnel 皆預設提供 HTTPS）。

---

## 操作紀錄（Changelog）

| 項目 | 內容 |
| --- | --- |
| 1. `package.json` 與套件安裝 | 補齊專案名稱（`kangjian-fact-check`）、版本（`1.0.0`）、`description` 與 `engines`；將 `vite` 等開發工具移至 `devDependencies`；修復 `esbuild@^0.25.0` 與 `vite@8` 之 `peerOptional esbuild@"^0.27.0 \|\| ^0.28.0"` 衝突（升級為 `^0.28.0`）；新增 `dev:client` 與 `typecheck` 指令，並將 `start` 調整為 `tsx server.ts` 以相容 Node 20+。 |
| 2. 建置與啟動驗證 | 完成 `npm install`、`npm run lint`、`npm run build` 驗證，並實測啟動伺服器確認頁面與 API 可正常回應。 |
| 3. GitHub Actions 部署 | 新增 `.github/workflows/deploy.yml`，整合型別檢查、動態 `VITE_BASE_PATH` 建置、`.nojekyll` 產生與 GitHub Pages 自動部署；同步於 `vite.config.ts` 加入 `base: process.env.VITE_BASE_PATH \|\| '/'`。 |
| 4. `.gitignore` 強化 | 擴充為完整分類忽略清單，阻擋依賴目錄、建置產物、暫存檔、系統檔、編輯器檔與各式環境變數／私鑰檔案。 |
| 5. `README.md` 文件 | 記錄專案架構、安裝啟動步驟、指令表、CI/CD 部署設定、靜態/後端差異提醒與本次異動紀錄。 |
| 6. 補齊本機圖片與最佳化 | 移除失效的 `lh3.googleusercontent.com/aida/...` 暫時連結，重新生成 7 張風格統一的溫馨樂齡插圖並壓縮為輕量 JPEG（共約 483 KB）放入 `public/images/`，改以 `import.meta.env.BASE_URL` 載入，並修正 `ResilientImage` 切換圖片時重置錯誤狀態。 |
| 7. iOS / Android PWA 支援 | 新增 `public/manifest.webmanifest`、`public/sw.js`、180/192/512px 圖示（`public/icons/`）；補齊 `index.html` 的 iOS/Android meta 標籤、`AppShell` 的 `100dvh` 與 `safe-area-inset` 安全區域適配；順帶修正 `vite.config.ts` 中 `__dirname` 的 Vite 8 警告為 `import.meta.dirname`。 |

---

## 推送回 GitHub 的提醒

若本機 macOS 尚未安裝 `git`（出現 `xcode-select: error: No developer tools were found`），請先於終端機執行：

```bash
xcode-select --install
```

完成後即可在專案目錄初始化或同步遠端儲存庫並推送：

```bash
git status
git add .
git commit -m "chore: configure package.json, gitignore, GitHub Pages CI/CD, and README"
git push origin main
```
