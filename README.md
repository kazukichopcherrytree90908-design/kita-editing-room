# Kita Editing Room

名古屋市北区の民泊 LP 兼デジタル・ローカルガイド（MVP）。

## 技術

- Next.js (App Router) + Tailwind CSS + lucide-react
- Vercel Free Tier 想定（固定費ゼロ）

## 開発

```bash
npm install
npm run dev
```

http://localhost:3000

## 差し替えポイント

| ファイル | 内容 |
|----------|------|
| `src/lib/site.ts` | 予約URL・店舗データ・メール・コピー |
| `src/components/Hero.tsx` | ヒーロー画像（Unsplash仮） |
| `src/components/SpaceStory.tsx` | ビフォー/アフター実写 |

## デプロイ

GitHub 連携後、Vercel に Import。環境変数は現状不要。
