# 市場調査・物件選定・週次経営判断（自動化ベース）

CEO基準をコード化した週次ジョブです。

## 構造

```
tools/market_analyzer/
  market_analyzer.py   # 収集(モック) → Sランク判定 → LLMレポート → 通知
  requirements.txt
  output/              # 実行時に生成（gitignore推奨）
.github/workflows/
  weekly-analysis.yml  # 毎週月曜 08:00 JST
```

## ローカル実行

```bash
cd tools/market_analyzer
python market_analyzer.py
```

APIキーがなくてもテンプレートレポートが出力されます。

## Sランク条件（CEO）

- エリア: 半田市 / 名古屋市北区
- 間取り: 1K〜2LDK
- 家賃: ≤ ¥70,000
- 想定利益: `¥12,000 × 12泊 − 家賃 − 運営費(既定¥35,000)` ≥ ¥40,000

## Secrets（GitHub / ローカル env）

| 名前 | 用途 |
|------|------|
| `OPENAI_API_KEY` | AIレポート（任意） |
| `SLACK_WEBHOOK_URL` | Slack通知 |
| `LINE_NOTIFY_TOKEN` | LINE Notify |
| `SMTP_*` / `REPORT_*` | メール |

## 次の実装ステップ

1. `fetch_listings_mock` → 不動産ポータル取得に置換
2. `fetch_market_snapshot_mock` → AirROI等に置換
3. LINE Messaging API への移行（Notify終了対応）
