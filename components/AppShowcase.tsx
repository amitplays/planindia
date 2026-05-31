"use client";

import { useEffect, useState } from "react";
import { appFeatures, sampleDay } from "@/lib/data";
import { Icon, type IconName } from "./Icons";

function ScreenHeader({ title, badge }: { title: string; badge?: string }) {
  return (
    <div className="flex items-center justify-between">
      <p className="font-display text-lg text-ivory">{title}</p>
      {badge && (
        <span className="rounded-full bg-white/[0.07] px-2.5 py-1 text-[0.6rem] uppercase tracking-[0.14em] text-goldlight">
          {badge}
        </span>
      )}
    </div>
  );
}

function Bubble({ who, children }: { who: "bot" | "me"; children: React.ReactNode }) {
  return (
    <div
      className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed ${
        who === "bot"
          ? "bg-white/[0.06] text-ivory/85"
          : "ml-auto bg-gold/25 text-ivory"
      }`}
    >
      {children}
    </div>
  );
}

const screens: React.ReactNode[] = [
  // 0 — Ask anything about India (anonymous, before/after the trip)
  <div key="ask" className="space-y-2.5">
    <ScreenHeader title="Ask India" badge="Anonymous" />
    <Bubble who="me">Is the street food in Old Delhi safe to eat?</Bubble>
    <Bubble who="bot">
      In the places we vet, yes — every kitchen in your folio is pre-cleared. Outside
      it, ask me and I&apos;ll tell you which stalls are safe this week.
    </Bubble>
    <Bubble who="me">Who built the Jama Masjid, and when?</Bubble>
    <Bubble who="bot">
      Shah Jahan, finished 1656 — the emperor who built the Taj. I can read you the
      rest on the walk.
    </Bubble>
    <p className="pt-1 text-[0.62rem] uppercase tracking-[0.14em] text-ivory/40">
      No account · no name required
    </p>
  </div>,

  // 1 — Ask in plain words (AI concierge)
  <div key="0" className="space-y-2.5">
    <ScreenHeader title="Concierge" badge="AI · live" />
    <Bubble who="me">Move dinner an hour later — somewhere on the water.</Bubble>
    <Bubble who="bot">
      Done. Ambrai terrace, 8:30, lakeside. Leïla, your principal, has held the
      table and told your driver.
    </Bubble>
    <p className="pt-1 text-[0.62rem] uppercase tracking-[0.14em] text-ivory/40">
      Drafted by the app · confirmed by a human
    </p>
  </div>,

  // 1 — It knows where you're standing (location-aware)
  <div key="1" className="space-y-3">
    <ScreenHeader title="Where you are" badge="Udaipur" />
    <div className="rounded-md bg-white/[0.05] p-3.5">
      <p className="text-sm font-medium text-ivory">City Palace · Mor Chowk</p>
      <p className="mt-1 text-xs leading-relaxed text-ivory/60">
        The peacocks you are standing before were set in glass in 1620 — one for
        each season.
      </p>
    </div>
    <p className="text-[0.62rem] uppercase tracking-[0.14em] text-goldlight">
      Nearby, vetted
    </p>
    {[
      ["Ambrai", "Lakeside lunch · 6 min"],
      ["Jagdish Temple", "Evening aarti at 7 · 4 min"],
    ].map(([a, b]) => (
      <div key={a} className="flex items-center gap-3 rounded-md bg-white/[0.04] px-3 py-2.5">
        <Icon name="pin" className="h-4 w-4 text-goldlight" />
        <div>
          <p className="text-xs font-medium text-ivory">{a}</p>
          <p className="text-[0.68rem] text-ivory/50">{b}</p>
        </div>
      </div>
    ))}
  </div>,

  // 2 — Works with no signal (offline folio / today)
  <div key="2" className="space-y-3">
    <ScreenHeader title="Today · offline" badge={sampleDay.place} />
    {sampleDay.items.map(([time, what], i) => (
      <div
        key={time}
        className={`flex gap-3 rounded-md px-3 py-2.5 ${
          i === 0 ? "bg-gold/20" : "bg-white/[0.04]"
        }`}
      >
        <span className="w-12 text-xs text-gold">{time}</span>
        <p className="text-xs text-ivory/85">{what}</p>
      </div>
    ))}
  </div>,

  // 3 — One tap, and it's handled
  <div key="3" className="space-y-3">
    <ScreenHeader title="One tap" />
    <div className="grid grid-cols-2 gap-2">
      {(
        [
          ["car", "Car · 90 sec"],
          ["cross", "Physician"],
          ["globe", "Translate"],
          ["calendar", "Change plan"],
        ] as [IconName, string][]
      ).map(([icon, label]) => (
        <div
          key={label}
          className="flex flex-col items-center gap-1.5 rounded-md bg-white/[0.04] py-4 text-xs text-ivory/80"
        >
          <Icon name={icon} className="h-5 w-5 text-gold" />
          {label}
        </div>
      ))}
    </div>
  </div>,

  // 4 — Kept, and remembered (vault + memories)
  <div key="4" className="space-y-3">
    <ScreenHeader title="Kept" badge="Encrypted" />
    {[
      ["lock", "Passport & visa"],
      ["receipt", "Insurance · folio"],
    ].map(([icon, label]) => (
      <div key={label} className="flex items-center gap-3 rounded-md bg-white/[0.04] px-3 py-2.5 text-xs text-ivory/85">
        <Icon name={icon as IconName} className="h-4 w-4 text-goldlight" />
        {label}
      </div>
    ))}
    <div className="grid grid-cols-2 gap-2 pt-1">
      <div className="col-span-2 h-20 rounded-md bg-gradient-to-br from-gold/40 to-wine/40" />
      <div className="h-14 rounded-md bg-white/[0.06]" />
      <div className="h-14 rounded-md bg-white/[0.06]" />
    </div>
    <p className="text-[0.68rem] text-ivory/50">Your film, delivered here.</p>
  </div>,
];

export function AppShowcase() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const t = setInterval(
      () => setActive((a) => (a + 1) % appFeatures.length),
      4600
    );
    return () => clearInterval(t);
  }, []);

  return (
    <div className="grid items-center gap-12 lg:grid-cols-[1fr_auto]">
      <div className="order-2 space-y-2 lg:order-1">
        {appFeatures.map((f, i) => (
          <button
            key={f.title}
            onClick={() => setActive(i)}
            className={`flex w-full items-start gap-4 rounded-md border p-4 text-left transition-all duration-500 ${
              active === i
                ? "border-gold/40 bg-white/[0.05]"
                : "border-transparent hover:bg-white/[0.03]"
            }`}
          >
            <span
              className={`mt-0.5 font-display text-lg ${
                active === i ? "text-goldlight" : "text-ivory/35"
              }`}
            >
              {String(i + 1).padStart(2, "0")}
            </span>
            <div>
              <p className={active === i ? "text-ivory" : "text-ivory/70"}>
                {f.title}
              </p>
              <p
                className={`mt-1 text-sm leading-relaxed transition-all duration-500 ${
                  active === i
                    ? "max-h-24 opacity-100"
                    : "max-h-0 overflow-hidden opacity-0"
                } text-ivory/55`}
              >
                {f.desc}
              </p>
            </div>
          </button>
        ))}
      </div>

      {/* Phone */}
      <div className="order-1 mx-auto lg:order-2">
        <div className="relative h-[560px] w-[270px] rounded-[2.6rem] border border-white/10 bg-[#0f0d0a] p-3 shadow-[0_40px_90px_-40px_rgba(0,0,0,0.8)]">
          <div className="absolute left-1/2 top-3 z-10 h-5 w-24 -translate-x-1/2 rounded-full bg-[#0f0d0a]" />
          <div className="h-full overflow-hidden rounded-[2rem] bg-gradient-to-b from-[#1c1813] to-[#100d0a] p-5 pt-9">
            {screens[active]}
          </div>
        </div>
      </div>
    </div>
  );
}
