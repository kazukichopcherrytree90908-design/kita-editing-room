"use client";

import Image from "next/image";
import { useState } from "react";
import { editingPoints } from "../lib/site";

const beforeSrc =
  "https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&w=1400&q=80";
const afterSrc =
  "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1400&q=80";

export function SpaceStory() {
  const [mode, setMode] = useState<"before" | "after">("after");

  return (
    <section
      id="space"
      className="border-t border-line bg-concrete/50 px-5 py-20 sm:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <p className="text-xs font-medium tracking-[0.2em] text-axis uppercase">
          60,000 Yen Edit
        </p>
        <h2 className="mt-3 font-display text-3xl text-ink sm:text-4xl">
          6万円の空間編集
        </h2>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
          家具を買い揃えた部屋ではなく、光・素材・余白の三要素で見た目と体験を変えた実験です。
          建築設計の施工事例として、コストと判断のプロセスごと公開しています。
        </p>

        <div className="mt-10 overflow-hidden border border-line bg-paper">
          <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-3">
            <p className="text-sm text-muted">ビフォー / アフター</p>
            <div className="flex border border-line">
              <button
                type="button"
                onClick={() => setMode("before")}
                className={`px-3 py-1.5 text-xs transition-colors ${
                  mode === "before"
                    ? "bg-ink text-paper"
                    : "bg-paper text-muted hover:text-ink"
                }`}
              >
                Before
              </button>
              <button
                type="button"
                onClick={() => setMode("after")}
                className={`px-3 py-1.5 text-xs transition-colors ${
                  mode === "after"
                    ? "bg-ink text-paper"
                    : "bg-paper text-muted hover:text-ink"
                }`}
              >
                After
              </button>
            </div>
          </div>

          <div className="relative aspect-[16/10] w-full">
            <Image
              key={mode}
              src={mode === "before" ? beforeSrc : afterSrc}
              alt={
                mode === "before"
                  ? "編集前のプレースホルダー空間"
                  : "編集後のプレースホルダー空間"
              }
              fill
              sizes="(max-width: 768px) 100vw, 960px"
              className="animate-fade-in object-cover"
            />
          </div>
        </div>

        <div className="mt-10 grid gap-8 border-t border-line pt-10 md:grid-cols-3">
          {editingPoints.map((point) => (
            <div key={point.id}>
              <h3 className="font-display text-2xl text-ink">
                {point.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {point.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
