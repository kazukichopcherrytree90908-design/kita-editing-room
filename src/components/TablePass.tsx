import { Clock3, MapPin, Utensils } from "lucide-react";
import { tablePass } from "../lib/site";

export function TablePass() {
  return (
    <section
      id="table-pass"
      className="border-t border-line bg-paper px-5 py-20 sm:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <p className="text-xs font-medium tracking-[0.2em] text-axis uppercase">
          Local Table Pass
        </p>
        <h2 className="mt-3 font-display text-3xl text-ink sm:text-4xl">
          デジタル・テーブルパス
        </h2>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
          観光マップではなく、徒歩圏の実在店だけを朝・昼・夜で編集しています。
          来店時は「宿の案内です」と一言伝えてください。
        </p>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {tablePass.map((spot) => (
            <article
              key={spot.id}
              className="flex flex-col border border-line bg-concrete/40 p-5 transition-colors hover:border-axis/40"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="bg-ink px-2.5 py-1 text-xs tracking-wide text-paper">
                  {spot.slotLabel}
                </span>
                <span className="inline-flex items-center gap-1 text-xs text-muted">
                  <Clock3 className="h-3.5 w-3.5" aria-hidden />
                  徒歩{spot.walkMinutes}分
                </span>
              </div>

              <h3 className="mt-5 font-display text-xl text-ink">
                {spot.name}
              </h3>
              <p className="mt-1 inline-flex items-center gap-1.5 text-sm text-muted">
                <Utensils className="h-3.5 w-3.5" aria-hidden />
                {spot.genre}
              </p>

              <dl className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="text-xs tracking-wide text-muted">おすすめ</dt>
                  <dd className="mt-1 text-ink">{spot.recommend}</dd>
                </div>
                <div>
                  <dt className="text-xs tracking-wide text-muted">特典の伝え方</dt>
                  <dd className="mt-1 leading-relaxed text-ink">{spot.perk}</dd>
                </div>
              </dl>

              <a
                href={spot.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center justify-center gap-2 border border-ink px-4 py-2.5 text-sm text-ink transition-colors hover:bg-ink hover:text-paper"
              >
                <MapPin className="h-4 w-4" aria-hidden />
                Google Maps で開く
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
