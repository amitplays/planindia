"use client";

import { useEffect, useState } from "react";
import type { Accent, ChapterGalleryItem } from "@/lib/data";
import { Figure } from "./Figure";
import { Icon } from "./Icons";

/* A compact echo of the landing-hero pile: a loose scatter of printed
   photographs of the places this chapter visits. Any print lifts to the top
   and shows its label on hover — and, left alone, one is brought forward at
   random every few seconds, the same effect unattended. */

type Slot = { left: string; top: string; rot: string; step: string };

// resting positions inside the cluster frame, ordered so the pile reads as
// balanced at the counts we actually have: the first four fill the four
// quadrants (a 2×2 pile), and the fifth nestles into the centre to bind them.
const SLOTS: Slot[] = [
  { left: "5%", top: "4%", rot: "-7deg", step: "-22px" }, // top-left
  { left: "40%", top: "2%", rot: "6deg", step: "22px" }, // top-right
  { left: "9%", top: "39%", rot: "5deg", step: "-20px" }, // bottom-left
  { left: "44%", top: "38%", rot: "-6deg", step: "22px" }, // bottom-right
  { left: "26%", top: "21%", rot: "3deg", step: "16px" }, // centre
  { left: "28%", top: "0%", rot: "-3deg", step: "18px" }, // spare
];

function Print({
  item,
  slot,
  index,
  active,
  accent,
  onActivate,
}: {
  item: ChapterGalleryItem;
  slot: Slot;
  index: number;
  active: boolean;
  accent: Accent;
  onActivate: () => void;
}) {
  return (
    <figure
      onMouseEnter={onActivate}
      style={{ left: slot.left, top: slot.top, zIndex: active ? 70 : 20 + index }}
      className="group absolute w-[38%] transition-[z-index] delay-[280ms] duration-0"
    >
      {/* the label pill, in the black voice of the primary action */}
      <div
        className={`pointer-events-none absolute bottom-full left-1/2 z-10 mb-2.5 w-[13.5rem] -translate-x-1/2 rounded-2xl bg-ink px-3.5 py-2.5 text-left text-ivory shadow-[0_18px_40px_-24px_rgba(27,24,19,0.85)] transition-all duration-300 ease-out ${
          active ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0"
        }`}
      >
        <span className="flex items-center gap-2">
          <Icon name="diamond" className="h-3 w-3 shrink-0 text-gold" />
          <span className="text-[0.58rem] font-medium uppercase tracking-[0.2em]">
            {item.label}
          </span>
        </span>
        <span className="mt-1 block text-[0.7rem] leading-snug text-mist">
          {item.desc}
        </span>
      </div>

      <div className="cover-plate-in" style={{ animationDelay: `${0.05 + index * 0.07}s` }}>
        <div
          className={`cover-tilt ${active ? "is-lifted" : ""}`}
          style={
            {
              "--rest-rot": slot.rot,
              "--step-x": slot.step,
            } as React.CSSProperties
          }
        >
          <div
            className={`relative rounded-[1px] bg-[#fcfaf6] p-[5px] pb-[7px] ring-1 ring-line transition-shadow duration-500 ${
              active
                ? "shadow-[0_36px_72px_-30px_rgba(27,24,19,0.7)]"
                : "shadow-[0_20px_44px_-24px_rgba(27,24,19,0.58)]"
            }`}
          >
            <div className="relative aspect-[4/5] overflow-hidden bg-cream">
              <Figure
                src={item.src}
                alt={`${item.label} — ${item.desc}`}
                accent={accent}
                label={item.label}
                className="h-full w-full"
                imgClassName="kenburns"
                sizes="18vw"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/20 to-transparent" />
            </div>
          </div>
        </div>
      </div>
    </figure>
  );
}

export function ChapterCluster({
  items,
  accent = "gold",
  className = "",
}: {
  items: ChapterGalleryItem[];
  accent?: Accent;
  className?: string;
}) {
  const pile = items.slice(0, SLOTS.length);
  const [lifted, setLifted] = useState<string | null>(pile[pile.length - 1]?.src ?? null);
  const [hovering, setHovering] = useState(false);

  // unattended, bring a random print to the front every few seconds — the same
  // lift-and-label as a hover, turning the stack over like a slow carousel
  useEffect(() => {
    if (hovering || pile.length < 2) return;
    const t = setInterval(() => {
      setLifted((cur) => {
        let next = cur;
        while (next === cur) {
          next = pile[Math.floor(Math.random() * pile.length)].src;
        }
        return next;
      });
    }, 2600);
    return () => clearInterval(t);
  }, [hovering, pile]);

  return (
    <div
      className={`relative mx-auto aspect-[5/4] w-full max-w-[30rem] ${className}`}
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
    >
      {pile.map((item, i) => (
        <Print
          key={item.src + i}
          item={item}
          slot={SLOTS[i]}
          index={i}
          accent={accent}
          active={lifted === item.src}
          onActivate={() => setLifted(item.src)}
        />
      ))}
    </div>
  );
}
