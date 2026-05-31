"use client";

import { useRef, useState } from "react";
import type { Plate } from "@/lib/data";
import { Figure } from "./Figure";
import { Icon } from "./Icons";

const roman = ["i", "ii", "iii", "iv", "v", "vi", "vii", "viii", "ix", "x"];

interface StackedGalleryProps {
  plates: Plate[];
  className?: string;
}

export function StackedGallery({ plates, className = "" }: StackedGalleryProps) {
  const [index, setIndex] = useState(0);
  const startX = useRef<number | null>(null);
  const n = plates.length;

  const advance = (dir: number) =>
    setIndex((i) => (i + dir + n) % n);

  const front = plates[index];

  return (
    <div className={className}>
      {/* Deck */}
      <div
        className="relative mx-auto aspect-[4/5] w-full max-w-[440px] select-none"
        onPointerDown={(e) => (startX.current = e.clientX)}
        onPointerUp={(e) => {
          if (startX.current === null) return;
          const dx = e.clientX - startX.current;
          if (Math.abs(dx) > 40) advance(dx < 0 ? 1 : -1);
          else advance(1);
          startX.current = null;
        }}
        role="group"
        aria-label="Image plates — tap or swipe to advance"
      >
        {plates.map((p, i) => {
          const pos = (i - index + n) % n;
          const visible = pos <= 2;
          const style: React.CSSProperties = {
            transform: `translate(${pos * 16}px, ${pos * 14}px) rotate(${
              pos * 2.2
            }deg) scale(${1 - pos * 0.045})`,
            zIndex: 30 - pos,
            opacity: visible ? 1 : 0,
            pointerEvents: pos === 0 ? "auto" : "none",
          };
          return (
            <figure
              key={i}
              style={style}
              className="absolute inset-0 cursor-pointer overflow-hidden rounded-sm border border-line bg-white shadow-[0_30px_70px_-40px_rgba(27,24,19,0.6)] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
            >
              <Figure
                src={p.src}
                alt={`${p.title} — ${p.place}`}
                label={p.title}
                accent={p.accent}
                className="h-full w-full"
                sizes="440px"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-ink/15" />
              {/* plate marks */}
              <span className="plate-cap absolute left-4 top-4 text-ivory/90">
                {roman[i]}.
              </span>
              <span className="plate-cap absolute right-4 top-4 text-ivory/80">
                {String(i + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
              </span>
              {/* thin inset frame */}
              <span className="pointer-events-none absolute inset-3 border border-ivory/25" />
            </figure>
          );
        })}
      </div>

      {/* Caption + controls */}
      <div className="mx-auto mt-7 flex max-w-[440px] items-end justify-between gap-4">
        <div className="min-h-[58px]">
          <p className="font-display text-2xl leading-tight text-ink">
            {front.title}
          </p>
          <p className="plate-cap mt-1.5 text-gold">{front.place}</p>
          <p className="mt-1 text-sm italic text-slate">{front.note}</p>
        </div>
        <div className="flex shrink-0 gap-2">
          <button
            onClick={() => advance(-1)}
            aria-label="Previous plate"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink transition-colors hover:border-ink hover:bg-ink hover:text-ivory"
          >
            <Icon name="chevronLeft" className="h-4 w-4" />
          </button>
          <button
            onClick={() => advance(1)}
            aria-label="Next plate"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink transition-colors hover:border-ink hover:bg-ink hover:text-ivory"
          >
            <Icon name="chevronRight" className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
