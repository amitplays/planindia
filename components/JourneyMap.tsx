"use client";

import { useEffect, useRef, useState } from "react";

/* Approximate positions on a 100 × 116 canvas (equirectangular over India). */
const COORDS: Record<string, [number, number]> = {
  delhi: [34.6, 36.1],
  mumbai: [22.1, 70.3],
  bombay: [22.1, 70.3],
  bengaluru: [35.8, 92.2],
  bangalore: [35.8, 92.2],
  kolkata: [66.9, 57.7],
  calcutta: [66.9, 57.7],
  jaipur: [30.6, 42.2],
  udaipur: [24.5, 50.5],
  lucknow: [45.5, 42.4],
  amritsar: [28, 25.4],
  kochi: [31.9, 103.1],
  kerala: [31.9, 103.1],
  agra: [36.9, 41.1],
  "taj mahal": [36.9, 41.1],
  varanasi: [51.4, 47.9],
  chennai: [43.5, 91.8],
  madras: [43.5, 91.8],
  madurai: [37.3, 103.1],
  alleppey: [32, 104.6],
  mysuru: [33, 94.6],
  mysore: [33, 94.6],
  darjeeling: [66.8, 41.7],
  sundarbans: [68.5, 60],
  bhubaneswar: [59.6, 65.9],
  konark: [60.4, 67.3],
  jodhpur: [22.5, 44.4],
  jaisalmer: [16.4, 42.2],
  goa: [25.4, 83.8],
  shimla: [34.6, 27.2],
  mussoorie: [37, 29.5],
  ladakh: [35.7, 16.2],
  spiti: [36.9, 23],
  rishikesh: [37.8, 30.7],
  sikkim: [67.2, 40.7],
  ziro: [82.7, 39.7],
  majuli: [83.9, 41.5],
  chettinad: [39.2, 102.3],
  kutch: [13.2, 53.7],
  ajmer: [27.1, 43.8],
  pushkar: [27.1, 43.8],
  "bodh gaya": [57.2, 50.1],
  hampi: [32.5, 83.6],
  ellora: [28.8, 66.9],
  khajuraho: [42.5, 49.6],
  gwalior: [37.5, 44.7],
  ranthambore: [32.6, 45.4],
  pondicherry: [42.2, 95.9],
  pune: [25, 72.3],
};

// faint India silhouette (decorative, in the same 100×116 canvas)
const INDIA =
  "M35 12 C30 16 26 20 24 26 C20 30 14 38 13 44 C11 50 16 56 19 62 C21 68 22 74 25 80 C28 88 30 96 36 108 C38 112 39 112 41 106 C44 98 46 92 49 86 C54 78 58 72 61 66 C64 62 67 60 70 58 C74 54 80 50 86 44 C84 42 80 42 74 46 C66 50 60 46 54 38 C48 32 44 24 40 18 C38 14 37 12 35 12 Z";

interface JourneyMapProps {
  cities: string[];
  /** dark = on an ink background */
  dark?: boolean;
  className?: string;
}

export function JourneyMap({ cities, dark = false, className = "" }: JourneyMapProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setStarted(true);
          io.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const points = cities
    .map((c) => {
      const key = c.toLowerCase().trim();
      const xy = COORDS[key];
      return xy ? { city: c, x: xy[0], y: xy[1] } : null;
    })
    .filter(Boolean) as { city: string; x: number; y: number }[];

  if (points.length === 0) return null;

  const route = points.map((p, i) => `${i === 0 ? "M" : "L"}${p.x} ${p.y}`).join(" ");

  const ink = dark ? "#faf7f1" : "#1b1813";
  const faint = dark ? "rgba(250,247,241,0.14)" : "rgba(27,24,19,0.12)";
  const gold = "#a87b3d";
  const goldlight = "#c69a5a";
  const labelColor = dark ? "rgba(250,247,241,0.85)" : "#2a241d";

  return (
    <div ref={ref} className={className}>
      <svg viewBox="0 0 100 118" className="w-full" role="img" aria-label="Map of the journey through India">
        {/* graticule */}
        {[20, 40, 60, 80, 100].map((y) => (
          <line key={`h${y}`} x1="2" y1={y} x2="98" y2={y} stroke={faint} strokeWidth="0.15" />
        ))}
        {[20, 40, 60, 80].map((x) => (
          <line key={`v${x}`} x1={x} y1="4" x2={x} y2="112" stroke={faint} strokeWidth="0.15" />
        ))}

        {/* silhouette */}
        <path d={INDIA} fill={dark ? "rgba(250,247,241,0.04)" : "rgba(168,123,61,0.05)"} stroke={faint} strokeWidth="0.3" />

        {/* compass */}
        <g transform="translate(90 12)" stroke={gold} strokeWidth="0.4" fill="none">
          <circle r="3.4" />
          <path d="M0 -2.4 L1 1 L0 0.3 L-1 1 Z" fill={gold} stroke="none" />
          <text x="0" y="-4.2" textAnchor="middle" fontSize="2.2" fill={gold} stroke="none" style={{ letterSpacing: "0.1em" }}>N</text>
        </g>

        {/* route */}
        {points.length > 1 && (
          <path
            d={route}
            fill="none"
            stroke={gold}
            strokeWidth="0.55"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="2 1.6"
            pathLength={1}
            style={{
              strokeDasharray: 1,
              strokeDashoffset: started ? 0 : 1,
              transition: "stroke-dashoffset 2.6s cubic-bezier(0.16,1,0.3,1)",
            }}
          />
        )}

        {/* nodes */}
        {points.map((p, i) => (
          <a
            key={`${p.city}-${i}`}
            href={`https://en.wikipedia.org/wiki/${encodeURIComponent(p.city.replace(/ /g, "_"))}`}
            target="_blank"
            rel="noopener noreferrer"
            className="group"
          >
            <title>{p.city}</title>
            <circle
              cx={p.x}
              cy={p.y}
              r="2.6"
              fill="transparent"
              className="cursor-pointer"
            />
            <circle
              cx={p.x}
              cy={p.y}
              r="1.15"
              fill={i === 0 ? goldlight : gold}
              stroke={dark ? "#1b1813" : "#faf7f1"}
              strokeWidth="0.4"
              style={{
                opacity: started ? 1 : 0,
                transform: started ? "scale(1)" : "scale(0)",
                transformOrigin: `${p.x}px ${p.y}px`,
                transitionDelay: `${300 + i * 130}ms`,
              }}
            />
            <text
              x={p.x + (p.x > 70 ? -2.6 : 2.6)}
              y={p.y + 0.7}
              textAnchor={p.x > 70 ? "end" : "start"}
              fontSize="2.3"
              fill={labelColor}
              style={{
                fontFamily: "var(--font-cormorant)",
                opacity: started ? 1 : 0,
                transition: "opacity 0.6s ease-out",
                transitionDelay: `${500 + i * 130}ms`,
              }}
            >
              {p.city}
            </text>
          </a>
        ))}
      </svg>
    </div>
  );
}
