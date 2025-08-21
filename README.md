# Mediflow Minimal Jobs (Vite + React + Tailwind)

## デプロイ手順（Vercel）
1. このフォルダの**中身**をGitHubの新規Publicリポジトリ直下にアップロード（ZIPごとではなく**中身**）
2. VercelにGitHub連携 → Import Project → このリポジトリを選択
3. Build Command: `npm run build` / Output Directory: `dist`（自動検出でOK）
4. Deploy ボタン → 公開URLが発行されます

## ローカル開発
```bash
npm i
npm run dev
# http://localhost:5173 で確認
```

## 求人の追加
- `src/App.jsx` の `initialJobs` にテンプレをコピペしてCommitするだけ
