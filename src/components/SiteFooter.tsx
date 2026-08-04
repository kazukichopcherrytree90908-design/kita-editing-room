import { Mail } from "lucide-react";
import { site } from "../lib/site";

export function SiteFooter() {
  return (
    <footer
      id="architecture"
      className="border-t border-line bg-ink px-5 py-16 text-paper sm:px-8"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-10 md:flex-row md:items-end md:justify-between">
        <div className="max-w-xl">
          <p className="font-display text-2xl sm:text-3xl">
            {site.brand}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-paper/70">
            この宿は、低予算でも設計判断で空間を変えられることの実証です。
            同じアプローチでの建築・リノベーション・民泊立ち上げの相談を受け付けています。
          </p>
          <p className="mt-4 text-xs text-paper/50">{site.location}</p>
        </div>

        <a
          href={site.architectureMailto}
          className="inline-flex w-fit items-center gap-2 border border-paper/40 px-5 py-3 text-sm transition-colors hover:border-paper hover:bg-paper hover:text-ink"
        >
          <Mail className="h-4 w-4" aria-hidden />
          {site.architectureLabel}
        </a>
      </div>

      <p className="mx-auto mt-12 max-w-6xl text-xs text-paper/40">
        © {new Date().getFullYear()} {site.brand}. Prototype LP for portfolio &
        local guide.
      </p>
    </footer>
  );
}
