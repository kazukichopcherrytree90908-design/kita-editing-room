"""
Kita / Handa minpaku — weekly market analyzer (MVP skeleton)

CEO rules embedded:
  - Area: 愛知県半田市 or 名古屋市北区
  - Rent <= ¥70,000
  - Layout: 1K〜2LDK
  - S-rank: monthly profit >= ¥40,000
    profit ≈ ADR(¥12,000) × 12 nights − rent − opex
"""

from __future__ import annotations

import json
import os
import smtplib
import ssl
import sys
import urllib.error
import urllib.parse
import urllib.request
from dataclasses import asdict, dataclass
from datetime import datetime, timezone, timedelta
from email.message import EmailMessage
from pathlib import Path
from typing import Any

# ---------------------------------------------------------------------------
# Config (override via env)
# ---------------------------------------------------------------------------

ADR = int(os.getenv("MINPAKU_ADR", "12000"))
NIGHTS_PER_MONTH = int(os.getenv("MINPAKU_NIGHTS", "12"))
OPEX_DEFAULT = int(os.getenv("MINPAKU_OPEX", "35000"))  # OTA+光熱+清掃+保険等の概算
RENT_MAX = int(os.getenv("MINPAKU_RENT_MAX", "70000"))
PROFIT_MIN = int(os.getenv("MINPAKU_PROFIT_MIN", "40000"))
ALLOWED_AREAS = ("半田市", "名古屋市北区")
ALLOWED_LAYOUTS = ("1K", "1DK", "1LDK", "2K", "2DK", "2LDK")

JST = timezone(timedelta(hours=9))


@dataclass
class PropertyListing:
    id: str
    title: str
    area: str
    layout: str
    rent: int
    size_sqm: float
    url: str
    source: str = "mock"


@dataclass
class RankedProperty:
    listing: PropertyListing
    revenue: int
    opex: int
    profit: int
    rank: str  # "S" | "B" | "NG"


@dataclass
class MarketSnapshot:
    as_of: str
    handa_avg_adr: int
    kita_avg_adr: int
    handa_occupancy_hint: float
    kita_occupancy_hint: float
    note: str


# ---------------------------------------------------------------------------
# 1) Collect + score (mock / skeleton for real scrapers later)
# ---------------------------------------------------------------------------

def fetch_listings_mock() -> list[PropertyListing]:
    """Replace with SUUMO/HOME'S API or scrapers later."""
    return [
        PropertyListing(
            id="hnd-001",
            title="半田駅徒歩12分 1LDK 駐車場付",
            area="半田市",
            layout="1LDK",
            rent=55000,
            size_sqm=42.0,
            url="https://example.com/handa/001",
        ),
        PropertyListing(
            id="hnd-002",
            title="半田 2LDK 築浅（高家賃サンプル）",
            area="半田市",
            layout="2LDK",
            rent=95000,
            size_sqm=58.0,
            url="https://example.com/handa/002",
        ),
        PropertyListing(
            id="kita-001",
            title="大曽根徒歩8分 1K",
            area="名古屋市北区",
            layout="1K",
            rent=48000,
            size_sqm=24.0,
            url="https://example.com/kita/001",
        ),
        PropertyListing(
            id="kita-002",
            title="黒川 1DK",
            area="名古屋市北区",
            layout="1DK",
            rent=68000,
            size_sqm=28.5,
            url="https://example.com/kita/002",
        ),
        PropertyListing(
            id="out-001",
            title="栄 1LDK（エリア外）",
            area="名古屋市中区",
            layout="1LDK",
            rent=70000,
            size_sqm=35.0,
            url="https://example.com/naka/001",
        ),
    ]


def passes_hard_filters(p: PropertyListing) -> bool:
    if p.area not in ALLOWED_AREAS:
        return False
    if p.rent > RENT_MAX:
        return False
    if p.layout not in ALLOWED_LAYOUTS:
        return False
    return True


def estimate_monthly_profit(rent: int, opex: int = OPEX_DEFAULT) -> tuple[int, int]:
    """CEO簡易ロジック: ADR × 12泊 − 家賃 − 運営費."""
    revenue = ADR * NIGHTS_PER_MONTH
    profit = revenue - rent - opex
    return revenue, profit


def rank_properties(
    listings: list[PropertyListing] | None = None,
    opex: int = OPEX_DEFAULT,
) -> list[RankedProperty]:
    listings = listings or fetch_listings_mock()
    ranked: list[RankedProperty] = []
    for listing in listings:
        if not passes_hard_filters(listing):
            continue
        revenue, profit = estimate_monthly_profit(listing.rent, opex)
        if profit >= PROFIT_MIN:
            grade = "S"
        elif profit >= 0:
            grade = "B"
        else:
            grade = "NG"
        ranked.append(
            RankedProperty(
                listing=listing,
                revenue=revenue,
                opex=opex,
                profit=profit,
                rank=grade,
            )
        )
    ranked.sort(key=lambda r: r.profit, reverse=True)
    return ranked


def extract_s_rank(ranked: list[RankedProperty]) -> list[RankedProperty]:
    return [r for r in ranked if r.rank == "S"]


def fetch_market_snapshot_mock() -> MarketSnapshot:
    """Placeholder market KPIs — swap for AirDNA/AirROI later."""
    now = datetime.now(JST).strftime("%Y-%m-%d")
    return MarketSnapshot(
        as_of=now,
        handa_avg_adr=11000,
        kita_avg_adr=12000,
        handa_occupancy_hint=0.62,
        kita_occupancy_hint=0.70,
        note="仮数値。実データ接続前の週次運用検証用。",
    )


# ---------------------------------------------------------------------------
# 2) AI weekly report
# ---------------------------------------------------------------------------

def build_report_context(
    s_rank: list[RankedProperty],
    market: MarketSnapshot,
) -> dict[str, Any]:
    return {
        "generated_at": datetime.now(JST).isoformat(),
        "ceo_thresholds": {
            "areas": list(ALLOWED_AREAS),
            "rent_max": RENT_MAX,
            "layouts": list(ALLOWED_LAYOUTS),
            "adr": ADR,
            "nights": NIGHTS_PER_MONTH,
            "opex": OPEX_DEFAULT,
            "profit_min_s_rank": PROFIT_MIN,
        },
        "market": asdict(market),
        "s_rank_count": len(s_rank),
        "s_rank": [
            {
                **asdict(r.listing),
                "revenue": r.revenue,
                "opex": r.opex,
                "profit": r.profit,
                "rank": r.rank,
            }
            for r in s_rank
        ],
    }


def generate_report_fallback(ctx: dict[str, Any]) -> str:
    """LLMなしでも動く決定論テンプレート（CEO向け）。"""
    lines = [
        f"【週次経営サマリー】{ctx['generated_at']}",
        "",
        "■ 市場（仮）",
        f"- 半田 平均ADR目安: ¥{ctx['market']['handa_avg_adr']:,} / 稼働ヒント {ctx['market']['handa_occupancy_hint']:.0%}",
        f"- 北区 平均ADR目安: ¥{ctx['market']['kita_avg_adr']:,} / 稼働ヒント {ctx['market']['kita_occupancy_hint']:.0%}",
        f"- 注記: {ctx['market']['note']}",
        "",
        f"■ Sランク物件（月利≥¥{PROFIT_MIN:,}）: {ctx['s_rank_count']}件",
    ]
    if not ctx["s_rank"]:
        lines.append("- 該当なし。家賃交渉 or エリア外の見直しを検討。")
    else:
        for i, p in enumerate(ctx["s_rank"], 1):
            lines.append(
                f"{i}. [{p['area']}] {p['title']} / {p['layout']} / "
                f"家賃¥{p['rent']:,} → 想定月利¥{p['profit']:,} / {p['url']}"
            )
    lines += [
        "",
        "■ 今週のアクション（CEO）",
        "1. Sランク上位の権利関係（書面同意）を確認",
        "2. 半田案件は半田保健所・消防の事前相談可否を確認",
        "3. 家賃が上限付近の物件は悲観シナリオ（9泊・ADR1.0万）で再計算",
        "",
        "— automated by market_analyzer.py",
    ]
    return "\n".join(lines)


def generate_report_with_llm(ctx: dict[str, Any]) -> str:
    """OpenAI Chat Completions（APIキーがあるときのみ）。"""
    api_key = os.getenv("OPENAI_API_KEY")
    if not api_key:
        return generate_report_fallback(ctx)

    model = os.getenv("OPENAI_MODEL", "gpt-4o-mini")
    prompt = {
        "model": model,
        "messages": [
            {
                "role": "system",
                "content": (
                    "あなたは民泊事業のCEO補佐です。"
                    "日本語で、経営者向けの簡潔な週次サマリーを書いてください。"
                    "数字は正確に引用し、推測は推測と明記してください。"
                    "最後に今週の優先アクションを3つまで。"
                ),
            },
            {
                "role": "user",
                "content": (
                    "次のJSONを材料に週次レポートを作成してください。\n"
                    + json.dumps(ctx, ensure_ascii=False, indent=2)
                ),
            },
        ],
        "temperature": 0.3,
    }
    req = urllib.request.Request(
        "https://api.openai.com/v1/chat/completions",
        data=json.dumps(prompt).encode("utf-8"),
        headers={
            "Content-Type": "application/json",
            "Authorization": f"Bearer {api_key}",
        },
        method="POST",
    )
    try:
        with urllib.request.urlopen(req, timeout=60) as res:
            payload = json.loads(res.read().decode("utf-8"))
        return payload["choices"][0]["message"]["content"].strip()
    except (urllib.error.URLError, urllib.error.HTTPError, KeyError, IndexError) as exc:
        fallback = generate_report_fallback(ctx)
        return f"{fallback}\n\n[LLMエラーのためテンプレート出力]\n{exc}"


# ---------------------------------------------------------------------------
# 3) Notify (Slack / LINE / Email)
# ---------------------------------------------------------------------------

def _post_json(url: str, body: dict[str, Any]) -> None:
    data = json.dumps(body).encode("utf-8")
    req = urllib.request.Request(
        url,
        data=data,
        headers={"Content-Type": "application/json"},
        method="POST",
    )
    with urllib.request.urlopen(req, timeout=30) as res:
        res.read()


def notify_slack(text: str) -> bool:
    webhook = os.getenv("SLACK_WEBHOOK_URL")
    if not webhook:
        print("[notify] SLACK_WEBHOOK_URL not set — skip", file=sys.stderr)
        return False
    _post_json(webhook, {"text": text})
    return True


def notify_line(text: str) -> bool:
    """LINE Notify（トークン設定時）。サービス終了後は Messaging API へ置換。"""
    token = os.getenv("LINE_NOTIFY_TOKEN")
    if not token:
        print("[notify] LINE_NOTIFY_TOKEN not set — skip", file=sys.stderr)
        return False
    data = urllib.parse.urlencode({"message": text[:1000]}).encode("utf-8")
    req = urllib.request.Request(
        "https://notify-api.line.me/api/notify",
        data=data,
        headers={"Authorization": f"Bearer {token}"},
        method="POST",
    )
    with urllib.request.urlopen(req, timeout=30) as res:
        res.read()
    return True


def notify_email(text: str) -> bool:
    host = os.getenv("SMTP_HOST")
    user = os.getenv("SMTP_USER")
    password = os.getenv("SMTP_PASSWORD")
    to_addr = os.getenv("REPORT_TO_EMAIL")
    from_addr = os.getenv("REPORT_FROM_EMAIL", user or "")
    if not all([host, user, password, to_addr, from_addr]):
        print("[notify] SMTP / REPORT_TO_EMAIL not fully set — skip", file=sys.stderr)
        return False
    port = int(os.getenv("SMTP_PORT", "587"))
    msg = EmailMessage()
    msg["Subject"] = f"[民泊] 週次市場レポート {datetime.now(JST).date()}"
    msg["From"] = from_addr
    msg["To"] = to_addr
    msg.set_content(text)
    context = ssl.create_default_context()
    with smtplib.SMTP(host, port, timeout=30) as smtp:
        smtp.starttls(context=context)
        smtp.login(user, password)
        smtp.send_message(msg)
    return True


def dispatch_notifications(text: str) -> dict[str, bool]:
    results = {
        "slack": False,
        "line": False,
        "email": False,
    }
    for name, fn in (
        ("slack", notify_slack),
        ("line", notify_line),
        ("email", notify_email),
    ):
        try:
            results[name] = fn(text)
        except Exception as exc:  # noqa: BLE001 — weekly job must not die on one channel
            print(f"[notify] {name} failed: {exc}", file=sys.stderr)
            results[name] = False
    return results


# ---------------------------------------------------------------------------
# Orchestration
# ---------------------------------------------------------------------------

def run(output_dir: str | Path | None = None) -> dict[str, Any]:
    ranked = rank_properties()
    s_rank = extract_s_rank(ranked)
    market = fetch_market_snapshot_mock()
    ctx = build_report_context(s_rank, market)
    report = generate_report_with_llm(ctx)

    out = Path(output_dir or Path(__file__).resolve().parent / "output")
    out.mkdir(parents=True, exist_ok=True)
    stamp = datetime.now(JST).strftime("%Y%m%d_%H%M")
    report_path = out / f"weekly_report_{stamp}.txt"
    json_path = out / f"weekly_context_{stamp}.json"
    report_path.write_text(report, encoding="utf-8")
    json_path.write_text(json.dumps(ctx, ensure_ascii=False, indent=2), encoding="utf-8")

    notify_results = dispatch_notifications(report)

    summary = {
        "s_rank_count": len(s_rank),
        "report_path": str(report_path),
        "json_path": str(json_path),
        "notify": notify_results,
    }
    print(report)
    print("\n---")
    print(json.dumps(summary, ensure_ascii=False, indent=2))
    return summary


def main() -> None:
    run()


if __name__ == "__main__":
    main()
