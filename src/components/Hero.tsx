"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { heroSlides, site } from "../lib/site";

export function Hero() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setIndex((current) => (current + 1) % heroSlides.length);
    }, 5200);
    return () => window.clearInterval(id);
  }, []);

  return (
    <header className="relative min-h-[100svh] overflow-hidden bg-ink text-paper">
      <div className="absolute inset-0" aria-hidden>
        {heroSlides.map((slide, i) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ease-out ${
              i === index ? "opacity-100" : "opacity-0"
            }`}
          >
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              priority={i === 0}
              sizes="100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/35 to-ink/20" />
          </div>
        ))}
      </div>

      <div className="relative z-10 mx-auto flex min-h-[100svh] w-full max-w-6xl flex-col justify-end px-5 pb-14 pt-24 sm:px-8 sm:pb-20">
        <p className="animate-fade-up font-display text-3xl tracking-[0.04em] text-paper sm:text-5xl md:text-6xl">
          {site.brand}
        </p>
        <h1 className="animate-fade-up delay-1 mt-4 max-w-xl font-display text-xl leading-snug text-paper/95 sm:text-2xl md:text-3xl">
          {site.tagline}
        </h1>
        <p className="animate-fade-up delay-2 mt-4 max-w-md text-sm leading-relaxed text-paper/75 sm:text-base">
          {site.description}
        </p>
        <div className="animate-fade-up delay-3 mt-8 flex flex-wrap items-center gap-3">
          <a
            href={site.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-axis px-5 py-3 text-sm font-medium text-paper transition-colors hover:bg-axis-soft"
          >
            空室を確認して予約する
            <ArrowUpRight className="h-4 w-4" aria-hidden />
          </a>
          <a
            href="#table-pass"
            className="inline-flex items-center px-4 py-3 text-sm text-paper/80 underline-offset-4 transition-colors hover:text-paper hover:underline"
          >
            北区テーブルパスを見る
          </a>
        </div>

        <div
          className="mt-10 flex gap-2"
          role="tablist"
          aria-label="ヒーロー画像"
        >
          {heroSlides.map((slide, i) => (
            <button
              key={slide.id}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`画像 ${i + 1}`}
              onClick={() => setIndex(i)}
              className={`h-1 w-8 transition-colors ${
                i === index ? "bg-paper" : "bg-paper/30 hover:bg-paper/50"
              }`}
            />
          ))}
        </div>
      </div>
    </header>
  );
}
