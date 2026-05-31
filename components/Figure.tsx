"use client";

import { useState } from "react";
import type { Accent } from "@/lib/data";

const accentGradient: Record<Accent, string> = {
  gold: "linear-gradient(135deg, #2a241d 0%, #6b4f24 55%, #a87b3d 100%)",
  wine: "linear-gradient(135deg, #241015 0%, #4a1c25 55%, #6c2a36 100%)",
  sage: "linear-gradient(135deg, #1f241c 0%, #45503c 55%, #7d8a6f 100%)",
};

interface FigureProps {
  src: string;
  alt: string;
  /** shown as an elegant monogram if the image cannot load */
  label?: string;
  accent?: Accent;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  sizes?: string;
}

/**
 * An image that never shows a broken state. If the remote photograph fails to
 * load, it falls back to an on-brand gradient panel carrying the label —
 * keeping every card and hero looking intentional.
 */
export function Figure({
  src,
  alt,
  label,
  accent = "gold",
  className = "",
  imgClassName = "",
  priority = false,
  sizes,
}: FigureProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    const initial = (label ?? alt ?? "").trim().charAt(0).toUpperCase();
    return (
      <div
        className={`relative flex items-center justify-center overflow-hidden ${className}`}
        style={{ background: accentGradient[accent] }}
        role="img"
        aria-label={alt}
      >
        <div
          className="absolute inset-0 opacity-[0.10]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(45deg, #fff 0, #fff 1px, transparent 1px, transparent 16px)",
          }}
        />
        {/* large watermark initial */}
        <span
          className="pointer-events-none absolute select-none font-[family-name:var(--font-cormorant)] text-[14rem] font-light leading-none text-ivory/[0.08]"
          aria-hidden="true"
        >
          {initial}
        </span>
        {/* thin inset frame */}
        <span className="pointer-events-none absolute inset-4 border border-ivory/15" />
        {label && (
          <span className="relative px-6 text-center font-[family-name:var(--font-cormorant)] text-2xl font-light tracking-wide text-ivory/90">
            {label}
          </span>
        )}
      </div>
    );
  }

  return (
    <div className={`overflow-hidden ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        sizes={sizes}
        onError={() => setFailed(true)}
        className={`h-full w-full object-cover ${imgClassName}`}
      />
    </div>
  );
}
