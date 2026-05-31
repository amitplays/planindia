import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { Icon } from "@/components/Icons";
import { AppShowcase } from "@/components/AppShowcase";
import { AskIndia } from "@/components/AskIndia";
import { ServiceStack } from "@/components/ServiceStack";
import { JourneyMap } from "@/components/JourneyMap";
import {
  tiers,
  journeyHow,
  serviceGroups,
  worries,
  investment,
  principals,
  gifting,
  promise,
  discretion,
  investmentLadder,
  groundTeam,
  awards,
  endToEnd,
} from "@/lib/data";
import { perPerson, formatMoney } from "@/lib/pricing";

export const metadata: Metadata = {
  title: "The Experience",
  description:
    "Everything handled, nothing to think about — how a journey is built, what we hold for you, the safety, the app, the three levels, and the people behind it.",
};

const matrix: { label: string; values: [string, string, string]; all?: boolean }[] = [
  { label: "Accommodation", values: ["Heritage 5-star", "Palaces & landmarks", "Aman · Oberoi · Taj flagships"] },
  { label: "Dining", values: ["Breakfast + vetted dining", "All meals + private dining", "Palace dinners & buy-outs"] },
  { label: "Ground transport", values: ["Private sedan", "Premium SUV", "S-Class / Range Rover fleet"] },
  { label: "Flights", values: ["All domestic", "Upgraded cabins", "Top cabins, end to end"] },
  { label: "Your guide", values: ["Expert, per city", "Private, exclusive", "Private + personal assistant"] },
  { label: "Photographer", values: ["—", "Included", "Included"] },
  { label: "Videographer", values: ["—", "Included", "Full film documentary"] },
  { label: "Personal security", values: ["—", "Discreet detail", "Discreet detail"] },
  { label: "Medical", values: ["Vetted network", "Private physician access", "On-call physician throughout"] },
  { label: "Itinerary changes", values: ["Reasonable", "Several major", "Unlimited, even mid-trip"] },
  { label: "Airport", values: ["Meet & assist", "VIP fast-track", "Private lounges end to end"] },
  { label: "Wellness", values: ["—", "Spa credit", "Daily spa + designer wardrobe"] },
  { label: "24/7 app & concierge", values: ["Included", "Included", "Included"], all: true },
  { label: "Visa assistance & eSIM", values: ["Included", "Included", "Included"], all: true },
];

export default function FeaturesPage() {
  return (
    <>
      <PageHeader
        eyebrow="The experience"
        title={
          <>
            Everything handled.
            <br />
            <span className="italic text-gold">Nothing to think about.</span>
          </>
        }
        intro="The hundreds of decisions a journey through India demands are made long before you arrive. What follows is the whole of that care — how a journey is built, what we hold for you, and the people who carry it."
      />

      {/* ─────────────── No.01 · How a journey is built ─────────────── */}
      <section className="section-y">
        <div className="container-rh">
          <Reveal className="max-w-2xl">
            <span className="section-no">No. 01 — How a journey is built</span>
            <h2 className="mt-5 h-section text-balance">
              Listen, design, accompany, remember.
            </h2>
            <p className="lede mt-6">
              Four movements, never rushed. The first is a conversation; the last
              outlasts the journey itself.
            </p>
          </Reveal>

          <div className="mt-14 grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {journeyHow.map((s, i) => (
              <Reveal key={s.n} delay={i * 70}>
                <div className="flex h-full flex-col bg-ivory p-8">
                  <div className="flex items-center justify-between">
                    <span className="font-display text-3xl text-gold/30">{s.n}</span>
                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/30 text-gold">
                      <Icon name={s.icon} className="h-5 w-5" />
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-2xl text-ink">{s.step}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate">
                    {s.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────── No.02 · What we hold for you ─────────────── */}
      <section className="bg-cream paper section-y">
        <div className="container-rh">
          <Reveal className="max-w-2xl">
            <span className="section-no">No. 02 — What we hold for you</span>
            <h2 className="mt-5 h-section text-balance">
              For every day you travel, we have spent weeks preparing.
            </h2>
            <p className="lede mt-6">
              The work arranges itself into three phases — before you leave, on
              the ground, and the personal layer that makes the journey yours.
            </p>
          </Reveal>

          {/* The end-to-end seam — everything except the visa, drawn as one line */}
          <Reveal className="mt-14">
            <div className="rounded-sm border border-line bg-ivory p-8 md:p-12">
              <span className="section-no">{endToEnd.eyebrow}</span>
              <h3 className="mt-4 h-section text-balance">{endToEnd.head}</h3>
              <p className="lede mt-5 max-w-2xl">{endToEnd.lead}</p>

              <ul className="mt-12">
                {endToEnd.nodes.map((n, i) => {
                  const last = i === endToEnd.nodes.length - 1;
                  return (
                    <li key={n.node} className="flex gap-5">
                      <div className="flex flex-col items-center">
                        <span
                          className={`mt-1.5 h-3 w-3 shrink-0 rounded-full ${
                            n.yours
                              ? "border-2 border-gold bg-ivory"
                              : "bg-gold"
                          }`}
                        />
                        {!last && (
                          <span className="w-px flex-1 bg-line" />
                        )}
                      </div>
                      <div className={last ? "pb-0" : "pb-9"}>
                        <div className="flex flex-wrap items-center gap-3">
                          <h4 className="font-display text-xl text-ink">
                            {n.node}
                          </h4>
                          {n.yours && (
                            <span className="rounded-full border border-gold/40 px-2.5 py-0.5 text-[0.6rem] uppercase tracking-[0.14em] text-gold">
                              Yours to hold
                            </span>
                          )}
                        </div>
                        <p
                          className={`mt-2 max-w-xl text-sm leading-relaxed ${
                            n.yours ? "text-ink/80" : "text-slate"
                          }`}
                        >
                          {n.body}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </Reveal>

          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {serviceGroups.map((g, i) => (
              <Reveal key={g.phase} delay={i * 80}>
                <div className="flex h-full flex-col rounded-sm border border-line bg-ivory p-8">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full border border-gold/30 bg-white text-gold">
                    <Icon name={g.icon} className="h-5 w-5" />
                  </span>
                  <h3 className="mt-6 font-display text-2xl text-ink">
                    {g.phase}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate">
                    {g.lead}
                  </p>
                  <ul className="mt-6 space-y-3 border-t border-line pt-6">
                    {g.items.map((it) => (
                      <li key={it} className="flex gap-3 text-sm text-slate">
                        <Icon
                          name="check"
                          className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                        />
                        {it}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-12">
            <p className="plate-cap mb-6 text-mist">
              The unglamorous machinery, in twelve parts
            </p>
            <ServiceStack />
          </Reveal>
        </div>
      </section>

      {/* ─────────────── Where journeys go (map) ─────────────── */}
      <section className="section-y">
        <div className="container-rh">
          <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-16">
            <Reveal>
              <span className="section-no">Where journeys go</span>
              <h2 className="mt-5 h-section text-balance">
                A country, end to end — on your terms.
              </h2>
              <p className="lede mt-6">
                From Ladakh&apos;s passes to the Kerala coast, every chapter is a
                private thread between the places worth your time. This is the
                shape of a generous season.
              </p>
              <Link href="/packages" className="link-cta mt-8">
                Read the thirteen chapters
                <Icon name="arrowRight" className="h-4 w-4" />
              </Link>
            </Reveal>
            <Reveal delay={120}>
              <div className="rounded-sm border border-line bg-cream p-6 md:p-10">
                <JourneyMap
                  cities={[
                    "Ladakh",
                    "Amritsar",
                    "Delhi",
                    "Jaipur",
                    "Udaipur",
                    "Varanasi",
                    "Kolkata",
                    "Darjeeling",
                    "Mumbai",
                    "Goa",
                    "Hampi",
                    "Kochi",
                    "Madurai",
                  ]}
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ─────────────── No.03 · Travel without worry (safety) ─────────────── */}
      <section
        id="safety"
        className="bg-ink text-ivory section-y scroll-mt-20"
      >
        <div className="container-rh">
          <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
            <Reveal>
              <div className="lg:sticky lg:top-28">
                <span className="section-no text-goldlight">
                  No. 03 — Travel without worry
                </span>
                <h2 className="mt-5 h-section text-ivory text-balance">
                  The concern that brought you here, answered.
                </h2>
                <p className="lede mt-6 text-ivory/65">
                  India&apos;s reputation for safety is the reason many never
                  come. We take that seriously — not with reassurances, but with a
                  team, a protocol, and a record.
                </p>
                <div className="mt-9 grid grid-cols-2 gap-px overflow-hidden rounded-sm border border-ivory/15 bg-ivory/15">
                  {[
                    ["0", "Safety incidents in 500+ journeys"],
                    ["< 2 min", "To reach a real person on SOS"],
                  ].map(([v, l]) => (
                    <div key={l} className="bg-ink p-6">
                      <p className="font-display text-3xl text-goldlight">{v}</p>
                      <p className="mt-2 text-xs leading-relaxed text-ivory/55">
                        {l}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <div>
              {worries.map((w, i) => (
                <Reveal key={w.fear} delay={i * 70}>
                  <div className="flex gap-5 border-t border-ivory/15 py-7 first:border-t-0 first:pt-0">
                    <span className="mt-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-goldlight/40 text-goldlight">
                      <Icon name={w.icon} className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="font-display text-2xl text-goldlight">
                        {w.fear}
                      </h3>
                      <p className="mt-3 max-w-xl text-[0.95rem] leading-relaxed text-ivory/75">
                        {w.answer}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────── No.04 · On discretion ─────────────── */}
      <section className="bg-cream paper section-y">
        <div className="container-rh">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            <Reveal>
              <span className="section-no">No. 04 — {discretion.eyebrow}</span>
              <h2 className="mt-5 h-section text-balance">{discretion.head}</h2>
              <p className="lede mt-6">{discretion.body}</p>
            </Reveal>
            <Reveal delay={100}>
              <ul>
                {discretion.rows.map((r) => (
                  <li
                    key={r.label}
                    className="border-t border-line py-5 first:border-t-0 first:pt-0"
                  >
                    <p className="plate-cap text-gold">{r.label}</p>
                    <p className="mt-2 text-sm leading-relaxed text-slate">
                      {r.body}
                    </p>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ─────────────── No.05 · The app ─────────────── */}
      <section id="app" className="bg-ink text-ivory section-y scroll-mt-20">
        <div className="container-rh">
          <AskIndia sectionNo="No. 05 — Ask India" />

          <Reveal className="mt-20 border-t border-ivory/12 pt-16">
            <p className="plate-cap mb-8 text-ivory/45">
              And on the ground — the same intelligence, in your hand
            </p>
            <AppShowcase />
          </Reveal>
        </div>
      </section>

      {/* ─────────────── No.06 · The three levels ─────────────── */}
      <section className="bg-cream paper section-y">
        <div className="container-rh">
          <Reveal className="mx-auto flex max-w-2xl flex-col items-center text-center">
            <span className="section-no justify-center">
              No. 06 — The three levels
            </span>
            <h2 className="mt-5 h-section">
              How completely will you be looked after?
            </h2>
            <p className="lede mt-6">
              Each level is the same standard of preparation. The difference is
              the height of the rooms, the speed of the vehicles, and the
              seniority of the people on the ground.
            </p>
          </Reveal>

          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {tiers.map((t, i) => (
              <Reveal key={t.id} delay={i * 80}>
                <div
                  className={`flex h-full flex-col rounded-sm border bg-white p-8 ${
                    t.popular
                      ? "border-gold shadow-[0_24px_60px_-34px_rgba(168,123,61,0.6)]"
                      : "border-line"
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/30 text-gold">
                      <Icon name={t.icon} className="h-5 w-5" />
                    </span>
                    {t.popular && (
                      <span className="rounded-full bg-gold px-3 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-ink">
                        Most chosen
                      </span>
                    )}
                  </div>
                  <h3 className="mt-5 font-display text-3xl text-ink">{t.name}</h3>
                  <p className="mt-1 text-sm italic text-gold">{t.tagline}</p>
                  <div className="mt-5 flex items-baseline gap-1.5">
                    <span className="text-xs uppercase tracking-[0.14em] text-mist">
                      from
                    </span>
                    <span className="font-display text-3xl text-ink">
                      {formatMoney(perPerson(t.id, "solo", "USD"), "USD")}
                    </span>
                    <span className="text-xs text-mist">/ person</span>
                  </div>

                  {t.addsOver && (
                    <p className="mt-5 text-xs font-medium uppercase tracking-[0.12em] text-gold">
                      {t.addsOver}
                    </p>
                  )}
                  <div className="mt-3 space-y-5">
                    {t.groups.map((g) => (
                      <div key={g.label}>
                        <p className="text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-slate">
                          {g.label}
                        </p>
                        <ul className="mt-2 space-y-2">
                          {g.items.map((it) => (
                            <li
                              key={it}
                              className="flex gap-2.5 text-sm text-slate"
                            >
                              <Icon
                                name="check"
                                className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                              />
                              {it}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>

                  <p className="mt-6 text-xs italic text-mist">{t.ideal}</p>
                  <Link
                    href="/packages"
                    className={`btn mt-6 w-full ${
                      t.popular ? "btn-gold" : "btn-primary"
                    }`}
                  >
                    Choose {t.name}
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Comparison matrix */}
          <Reveal className="mt-16 overflow-x-auto">
            <p className="plate-cap mb-6 text-mist">Every level, side by side</p>
            <table className="w-full min-w-[640px] border-collapse text-sm">
              <thead>
                <tr className="border-b border-line">
                  <th className="py-4 pr-4 text-left font-medium text-mist" />
                  {tiers.map((t) => (
                    <th
                      key={t.id}
                      className={`px-4 py-4 text-left font-display text-xl ${
                        t.popular ? "text-gold" : "text-ink"
                      }`}
                    >
                      {t.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {matrix.map((row) => (
                  <tr key={row.label} className="border-b border-line">
                    <td className="py-4 pr-4 align-top font-medium text-ink">
                      {row.label}
                    </td>
                    {row.values.map((v, i) => (
                      <td
                        key={i}
                        className={`px-4 py-4 align-top ${
                          tiers[i].popular ? "bg-gold/[0.04]" : ""
                        }`}
                      >
                        {v === "—" ? (
                          <span className="text-mist/60">—</span>
                        ) : row.all ? (
                          <span className="inline-flex items-center gap-2 text-slate">
                            <Icon name="check" className="h-4 w-4 text-gold" />
                            {v}
                          </span>
                        ) : (
                          <span className="text-slate">{v}</span>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>
        </div>
      </section>

      {/* ─────────────── No.07 · What your investment includes ─────────────── */}
      <section className="section-y">
        <div className="container-rh">
          <Reveal className="max-w-2xl">
            <span className="section-no">No. 07 — What your investment includes</span>
            <h2 className="mt-5 h-section text-balance">{investment.header}</h2>
          </Reveal>

          <div className="mt-12 grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-3">
            {investment.ratio.map((r, i) => (
              <Reveal key={r.label} delay={i * 80}>
                <div className="flex h-full flex-col bg-ivory p-8">
                  <p className="font-display text-[clamp(2.6rem,5vw,3.6rem)] font-light leading-none text-gold">
                    {r.stat}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-slate">
                    {r.label}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-10 grid gap-8 lg:grid-cols-[1.4fr_0.6fr]">
            <p className="text-lg leading-relaxed text-ink">
              {investment.inclusive}
            </p>
            <div className="border-t border-line pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <p className="font-display text-2xl text-ink">{investment.floor}</p>
              <p className="mt-4 text-sm italic leading-relaxed text-mist">
                {investment.after}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ─────────────── No.08 · The investment, in three movements ─────────────── */}
      <section className="bg-ivory section-y">
        <div className="container-rh">
          <Reveal className="max-w-2xl">
            <span className="section-no">No. 08 — {investmentLadder.eyebrow}</span>
            <h2 className="mt-5 h-section text-balance">
              {investmentLadder.head}
            </h2>
            <p className="lede mt-6">{investmentLadder.lead}</p>
          </Reveal>

          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {investmentLadder.rungs.map((r, i) => (
              <Reveal key={r.tier} delay={i * 80}>
                <div
                  className={`flex h-full flex-col rounded-sm border bg-white p-8 ${
                    r.popular
                      ? "border-gold shadow-[0_24px_60px_-34px_rgba(168,123,61,0.6)]"
                      : "border-line"
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/30 text-gold">
                      <Icon name={r.icon} className="h-5 w-5" />
                    </span>
                    {r.popular && (
                      <span className="rounded-full bg-gold px-3 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-ink">
                        Most chosen
                      </span>
                    )}
                  </div>
                  <h3 className="mt-5 font-display text-3xl text-ink">{r.tier}</h3>
                  <p className="mt-1 text-sm text-mist">{r.from}</p>
                  <ul className="mt-5 space-y-3 border-t border-line pt-5">
                    {r.changes.map((c) => (
                      <li
                        key={c}
                        className="flex gap-3 text-sm leading-relaxed text-slate"
                      >
                        <Icon
                          name="check"
                          className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                        />
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>

          <p className="mt-10 text-center text-sm italic text-mist max-w-2xl mx-auto">
            {investmentLadder.closer}
          </p>
        </div>
      </section>

      {/* ─────────────── No.09 · The people ─────────────── */}
      <section className="bg-cream paper section-y">
        <div className="container-rh">
          <Reveal className="max-w-2xl">
            <span className="section-no">No. 09 — The people</span>
            <h2 className="mt-5 h-section text-balance">
              Three principals. You will know them by name.
            </h2>
            <p className="lede mt-6">
              Not a call centre and not a form. One of these people answers your
              first letter, and carries your journey to its end.
            </p>
          </Reveal>

          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {principals.map((p, i) => (
              <Reveal key={p.name} delay={i * 80}>
                <div className="flex h-full flex-col rounded-sm border border-line bg-ivory p-8">
                  <div className="flex items-center gap-4">
                    <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-gold/30 bg-white font-display text-lg text-gold">
                      {p.initials}
                    </span>
                    <div>
                      <h3 className="font-display text-xl text-ink">{p.name}</h3>
                      <p className="text-sm text-gold">{p.role}</p>
                    </div>
                  </div>
                  <p className="mt-5 text-sm leading-relaxed text-slate">
                    {p.bio}
                  </p>
                  <p className="plate-cap mt-6 text-mist">{p.city}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────── No.10 · Beyond the principals ─────────────── */}
      <section className="bg-ivory section-y">
        <div className="container-rh">
          <Reveal className="max-w-2xl">
            <span className="section-no">No. 10 — {groundTeam.eyebrow}</span>
            <h2 className="mt-5 h-section text-balance">{groundTeam.head}</h2>
            <p className="lede mt-6">{groundTeam.lead}</p>
          </Reveal>

          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {groundTeam.guides.map((g, i) => {
              const initials = g.name
                .split(" ")
                .map((w) => w[0])
                .slice(0, 2)
                .join("");
              return (
                <Reveal key={g.name} delay={i * 60}>
                  <div className="flex h-full flex-col rounded-sm border border-line bg-white p-7">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full border border-gold/30 bg-cream font-display text-base text-gold">
                      {initials}
                    </span>
                    <h3 className="mt-5 font-display text-xl text-ink">
                      {g.name}
                    </h3>
                    <p className="plate-cap mt-1 text-gold">
                      {g.role} · {g.region}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-slate">
                      {g.note}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─────────────── No.11 · A gift ─────────────── */}
      <section className="section-y">
        <div className="container-rh">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-20">
            <Reveal>
              <span className="section-no">No. 11 — A gift</span>
              <h2 className="mt-5 h-section text-balance">{gifting.title}</h2>
              <p className="lede mt-6">{gifting.lead}</p>
            </Reveal>
            <Reveal delay={100}>
              <ul className="space-y-5 border-l border-line pl-8">
                {gifting.points.map((pt) => (
                  <li key={pt} className="flex gap-3 text-[0.95rem] text-slate">
                    <Icon
                      name="check"
                      className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                    />
                    {pt}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ─────────────── No.12 · Recognised, quietly ─────────────── */}
      <section className="bg-cream paper section-y">
        <div className="container-rh">
          <Reveal className="max-w-2xl">
            <span className="section-no">No. 12 — Recognised, quietly</span>
            <h2 className="mt-5 h-section text-balance">
              We do not pursue press; the recognitions that find us, we list
              here without ornament.
            </h2>
          </Reveal>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {awards.map((a, i) => (
              <Reveal key={a.line} delay={i * 60}>
                <div className="flex h-full flex-col rounded-sm border border-line bg-ivory p-7">
                  <div className="flex items-center justify-between">
                    <Icon name={a.icon} className="h-5 w-5 text-gold" />
                    <p className="plate-cap text-gold">{a.year}</p>
                  </div>
                  <h3 className="mt-5 font-display text-xl text-ink">
                    {a.line}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate">
                    {a.note}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────── No.13 · The promise ─────────────── */}
      <section className="bg-ink text-ivory section-y">
        <div className="container-rh">
          <Reveal className="mx-auto flex max-w-2xl flex-col items-center text-center">
            <span className="section-no justify-center text-goldlight">
              No. 13 — The promise
            </span>
            <h2 className="mt-5 h-section text-ivory">What we will always do.</h2>
          </Reveal>

          <div className="mt-14 grid gap-px overflow-hidden border border-ivory/15 bg-ivory/15 sm:grid-cols-2 lg:grid-cols-4">
            {promise.map((p, i) => (
              <Reveal key={p.head} delay={i * 70}>
                <div className="flex h-full flex-col bg-ink p-8">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full border border-goldlight/40 text-goldlight">
                    <Icon name={p.icon} className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 font-display text-xl text-goldlight">
                    {p.head}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ivory/65">
                    {p.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────── No.14 · Begin a conversation ─────────────── */}
      <section className="section-y">
        <div className="container-rh text-center">
          <Reveal>
            <span className="section-no justify-center">No. 14 — To begin</span>
            <h2 className="mx-auto mt-6 max-w-2xl font-display text-[clamp(2rem,4.5vw,3.5rem)] font-light leading-tight text-ink text-balance">
              Begin a conversation.
            </h2>
            <p className="lede mx-auto mt-6 max-w-lg">
              No sales call. A named principal writes back, by hand, within
              twenty-four hours.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <Link href="/contact" className="btn btn-primary">
                Begin a conversation
                <Icon name="arrowRight" className="h-4 w-4" />
              </Link>
              <Link href="/packages" className="btn btn-ghost">
                Browse the chapters
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
