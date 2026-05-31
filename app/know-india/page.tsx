import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { Figure } from "@/components/Figure";
import { Icon } from "@/components/Icons";
import { PageHeader } from "@/components/PageHeader";
import { StackedGallery } from "@/components/StackedGallery";
import { SocialWall } from "@/components/SocialWall";
import {
  knowIndiaIntro,
  civilization,
  worldWithin,
  regions,
  collections,
  featuredPlates,
  cuisine,
  languagesFaiths,
  etiquette,
  festivals2026,
  scarcity,
  groundTeam,
  dispatches,
  voices,
  ledger,
} from "@/lib/data";

export const metadata: Metadata = {
  title: "Know India · Plan India",
  description:
    "The longer view of India before you travel: how the land divides into seven regions, what each one eats, the languages and faiths you will hear, the customs worth carrying, and when to come.",
};

const roman = [
  "i", "ii", "iii", "iv", "v", "vi", "vii", "viii", "ix", "x", "xi", "xii", "xiii",
];

export default function KnowIndia() {
  return (
    <>
      <PageHeader
        eyebrow={knowIndiaIntro.eyebrow}
        title={knowIndiaIntro.title}
        intro={knowIndiaIntro.intro}
      />

      {/* ───────────────── No.01 · A country older than history ───────────────── */}
      <section className="bg-cream paper section-y">
        <div className="container-rh">
          <Reveal className="max-w-3xl">
            <span className="section-no">No. 01 — {civilization.eyebrow}</span>
            <h2 className="mt-6 h-section text-balance">{civilization.head}</h2>
            <p className="lede mt-6">{civilization.lead}</p>
          </Reveal>

          <div className="mt-14 grid grid-cols-2 gap-px overflow-hidden border border-line bg-line md:grid-cols-4">
            {civilization.facts.map((f, i) => (
              <Reveal key={i} delay={(i % 4) * 50}>
                <div className="group flex h-full flex-col bg-cream p-7">
                  <Icon
                    name={f.icon}
                    className="h-5 w-5 text-gold/70 transition-colors duration-500 group-hover:text-gold"
                  />
                  <span className="mt-4 font-display text-3xl leading-[1.05] text-gold">{f.stat}</span>
                  <p className="mt-3 text-sm leading-relaxed text-slate">{f.note}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-16 grid gap-10 md:grid-cols-2">
            {[civilization.pull, civilization.pull2].map((p, i) => (
              <Reveal key={i} delay={i * 120}>
                <figure className="overflow-hidden rounded-sm border border-line bg-cream">
                  <div className="relative aspect-[16/9] w-full overflow-hidden">
                    <Figure
                      src={p.img}
                      alt={p.place}
                      label={p.place}
                      accent={p.accent}
                      className="h-full w-full"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent" />
                    <span className="plate-cap absolute bottom-3 left-4 flex items-center gap-2 text-ivory/90">
                      <Icon name="pin" className="h-3.5 w-3.5" />
                      {p.place}
                    </span>
                  </div>
                  <div className="border-l-2 border-gold/40 p-6 md:p-7">
                    <blockquote className="font-display text-xl italic leading-relaxed text-ink text-balance md:text-2xl">
                      &ldquo;{p.text}&rdquo;
                    </blockquote>
                    <figcaption className="plate-cap mt-4 text-mist">
                      — {p.by}
                    </figcaption>
                  </div>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────────── No.02 · A world within the world ───────────────── */}
      <section className="section-y">
        <div className="container-rh">
          <Reveal className="max-w-3xl">
            <span className="section-no">No. 02 — {worldWithin.eyebrow}</span>
            <h2 className="mt-6 h-section text-balance">{worldWithin.head}</h2>
          </Reveal>

          <div className="mt-12 grid gap-px overflow-hidden border border-line bg-line md:grid-cols-2">
            <Reveal>
              <div className="flex h-full flex-col bg-cream p-8 md:p-10">
                <span className="plate-cap text-mist">You have seen</span>
                <ul className="mt-6 space-y-3">
                  {worldWithin.seen.map((s) => (
                    <li
                      key={s}
                      className="font-display text-xl leading-snug text-mist/70 line-through decoration-mist/30 decoration-1"
                    >
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={120}>
              <div className="flex h-full flex-col bg-ink p-8 text-ivory md:p-10">
                <span className="plate-cap text-goldlight">Instead</span>
                <p className="mt-6 font-display text-2xl leading-snug text-ivory text-balance md:text-3xl">
                  The world within the world.
                </p>
                <p className="mt-5 text-[0.95rem] leading-relaxed text-ivory/70">
                  {worldWithin.instead}
                </p>
              </div>
            </Reveal>
          </div>

          <div className="mt-px grid gap-px overflow-hidden border border-line border-t-0 bg-line sm:grid-cols-2 lg:grid-cols-4">
            {worldWithin.reasons.map((r, i) => (
              <Reveal key={r.label} delay={(i % 4) * 60}>
                <div className="flex h-full flex-col bg-cream p-7">
                  <p className="plate-cap text-gold">{r.label}</p>
                  <p className="mt-3 text-sm leading-relaxed text-slate">{r.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────────── No.03 · The seven Indias ───────────────── */}
      <section className="bg-cream paper section-y">
        <div className="container-rh">
          <Reveal className="max-w-3xl">
            <span className="section-no">No. 03 — The land</span>
            <h2 className="mt-6 h-section text-balance">
              There is no one India. There are seven.
            </h2>
            <p className="lede mt-6">
              The country divides less by border than by climate, grain and
              tongue. Read it as seven distinct worlds, each a journey of its
              own, and the map stops being overwhelming.
            </p>
          </Reveal>

          <div className="mt-16 space-y-16 md:space-y-24">
            {regions.map((r, i) => (
              <Reveal key={r.no}>
                <div className="grid items-center gap-7 md:grid-cols-2 md:gap-14">
                  <figure
                    className={`relative ${i % 2 === 0 ? "md:order-1" : "md:order-2"}`}
                  >
                    <Figure
                      src={r.image}
                      alt={r.name}
                      accent={r.accent}
                      label={r.span}
                      className="aspect-[4/3] w-full rounded-sm"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                    <span className="folio pointer-events-none absolute -top-6 left-2 text-7xl text-ink/8 md:-left-4">
                      {r.no}
                    </span>
                  </figure>
                  <div className={i % 2 === 0 ? "md:order-2" : "md:order-1"}>
                    <span className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/30 text-gold">
                      <Icon name={r.icon} className="h-5 w-5" />
                    </span>
                    <h3 className="mt-5 font-display text-2xl text-ink md:text-3xl">{r.name}</h3>
                    <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1">
                      <span className="plate-cap text-mist">{r.span}</span>
                      <span className="inline-flex items-center gap-1.5 text-[0.72rem] uppercase tracking-[0.16em] text-gold">
                        <Icon name="calendar" className="h-3.5 w-3.5" />
                        {r.season}
                      </span>
                    </div>
                    <p className="mt-5 text-[0.95rem] leading-relaxed text-slate">
                      {r.character}
                    </p>
                    <p className="mt-4 border-l-2 border-gold/30 pl-4 text-sm italic leading-relaxed text-mist">
                      {r.note}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────────── No.04 · The country, in chapters ───────────────── */}
      <section className="section-y">
        <div className="container-rh">
          <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
            <Reveal>
              <div>
                <span className="section-no">No. 04 — The country, in chapters</span>
                <h2 className="mt-6 h-section text-balance">
                  India is too large
                  <br />
                  for a single visit.
                </h2>
                <p className="lede mt-6">
                  We have grouped it into thirteen chapters — by region, by
                  period, by silence. Read four or five, properly. The remainder
                  is the next visit.
                </p>
                <div className="mt-10">
                  <StackedGallery plates={featuredPlates} />
                </div>
              </div>
            </Reveal>
            <Reveal delay={120}>
              <div className="lg:pt-2">
                <p className="plate-cap mb-6 text-mist">The index — thirteen chapters</p>
                <div className="border-t border-line">
                  {collections.map((c, i) => (
                    <Link
                      key={c.slug}
                      href={`/packages/${c.slug}`}
                      className="group grid grid-cols-[1.25rem_2.5rem_1fr_auto] items-center gap-3 border-b border-line py-4 transition-colors hover:bg-cream"
                    >
                      <span className="font-display text-base text-gold">{roman[i]}.</span>
                      <span className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/25 text-gold transition-colors duration-500 group-hover:border-gold/60">
                        <Icon name={c.icon} className="h-4 w-4" />
                      </span>
                      <span>
                        <span className="font-display text-xl text-ink">{c.name}</span>
                        <span className="mt-0.5 block text-sm text-mist">{c.tagline}</span>
                      </span>
                      <Icon
                        name="arrowRight"
                        className="h-4 w-4 self-center text-mist transition-all duration-500 group-hover:translate-x-1 group-hover:text-gold"
                      />
                    </Link>
                  ))}
                </div>
                <Link href="/packages" className="link-cta mt-8">
                  See the full index
                  <Icon name="arrowRight" className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ───────────────── No.05 · At the table ───────────────── */}
      <section className="bg-ink text-ivory section-y">
        <div className="container-rh">
          <Reveal className="max-w-3xl">
            <span className="section-no text-goldlight">No. 05 — {cuisine.eyebrow}</span>
            <h2 className="mt-6 h-section text-ivory text-balance">{cuisine.head}</h2>
            <p className="lede mt-6 text-ivory/65">{cuisine.lead}</p>
          </Reveal>
          <div className="mt-14 grid gap-px overflow-hidden rounded-sm border border-ivory/12 bg-ivory/12 sm:grid-cols-2 lg:grid-cols-3">
            {cuisine.plates.map((p, i) => (
              <Reveal key={p.region} delay={(i % 3) * 70}>
                <div className="flex h-full flex-col bg-ink p-8">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full border border-goldlight/40 text-goldlight">
                    <Icon name="leaf" className="h-5 w-5" />
                  </span>
                  <p className="plate-cap mt-5 text-goldlight">{p.region}</p>
                  <h3 className="mt-2 font-display text-2xl text-ivory">{p.signature}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ivory/70">{p.note}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────────── No.06 · Tongue and temple ───────────────── */}
      <section className="section-y">
        <div className="container-rh">
          <Reveal className="max-w-3xl">
            <span className="section-no">No. 06 — {languagesFaiths.eyebrow}</span>
            <h2 className="mt-6 h-section text-balance">{languagesFaiths.head}</h2>
            <p className="lede mt-6">{languagesFaiths.lead}</p>
          </Reveal>

          <div className="mt-14 grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <Reveal>
              <div className="rounded-sm border border-line bg-cream p-8 md:p-10">
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/30 text-gold">
                  <Icon name="message" className="h-5 w-5" />
                </span>
                <h3 className="mt-5 font-display text-2xl text-ink">{languagesFaiths.languageHead}</h3>
                <p className="mt-4 text-[0.95rem] leading-relaxed text-slate">
                  {languagesFaiths.languageBody}
                </p>
              </div>
            </Reveal>
            <Reveal delay={120}>
              <div>
                <h3 className="font-display text-2xl text-ink">{languagesFaiths.faithHead}</h3>
                <div className="mt-6 grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2">
                  {languagesFaiths.faiths.map((f, i) => (
                    <div key={f.name} className="flex h-full flex-col bg-cream p-6">
                      <div className="flex items-center gap-2.5">
                        <Icon name="diamond" className="h-3.5 w-3.5 text-gold" />
                        <p className="plate-cap text-gold">{f.name}</p>
                      </div>
                      <p className="mt-3 text-sm leading-relaxed text-slate">{f.note}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ───────────────── No.07 · How to read India ───────────────── */}
      <section className="bg-cream paper section-y">
        <div className="container-rh">
          <Reveal className="max-w-3xl">
            <span className="section-no">No. 07 — {etiquette.eyebrow}</span>
            <h2 className="mt-6 h-section text-balance">{etiquette.head}</h2>
            <p className="lede mt-6">{etiquette.lead}</p>
          </Reveal>
          <div className="mt-14 grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {etiquette.rows.map((r, i) => (
              <Reveal key={r.label} delay={(i % 3) * 60}>
                <div className="flex h-full flex-col bg-cream p-7">
                  <p className="plate-cap text-gold">{r.label}</p>
                  <p className="mt-3 text-sm leading-relaxed text-slate">{r.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────────── No.08 · When to come ───────────────── */}
      <section className="bg-ivory section-y">
        <div className="container-rh">
          <Reveal className="max-w-3xl">
            <span className="section-no">No. 08 — {festivals2026.eyebrow}</span>
            <h2 className="mt-6 h-section text-balance">{festivals2026.head}</h2>
            <p className="lede mt-6">{festivals2026.lead}</p>
          </Reveal>

          <div className="mt-14 border-t border-line">
            {festivals2026.windows.map((w, i) => (
              <Reveal key={i} delay={(i % 3) * 40}>
                <div className="grid grid-cols-1 gap-3 border-b border-line py-6 md:grid-cols-[14rem_1fr] md:gap-10">
                  <span className="plate-cap text-gold">{w.dates}</span>
                  <div>
                    <h3 className="font-display text-2xl text-ink">{w.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate">{w.note}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-14 grid gap-10 md:grid-cols-2">
            {festivals2026.quietWindows.map((q, i) => (
              <Reveal key={i} delay={i * 100}>
                <figure className="border-l-2 border-gold/40 pl-6">
                  <blockquote className="font-display text-xl italic leading-relaxed text-ink text-balance">
                    &ldquo;{q}&rdquo;
                  </blockquote>
                </figure>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-16 border-t border-line pt-10">
            <span className="section-no">The diary</span>
            <h3 className="mt-4 font-display text-2xl text-ink text-balance md:text-3xl">
              {scarcity.headline}
            </h3>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              <div>
                <span className="plate-cap text-gold">i.</span>
                <p className="mt-2 text-sm leading-relaxed text-slate">
                  {scarcity.windowOpen}
                </p>
              </div>
              <div>
                <span className="plate-cap text-gold">ii.</span>
                <p className="mt-2 text-sm leading-relaxed text-slate">
                  {scarcity.windowClosed}
                </p>
              </div>
              <div>
                <span className="plate-cap text-gold">iii.</span>
                <p className="mt-2 text-sm leading-relaxed text-slate">
                  {scarcity.windowRemaining}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ───────────────── No.09 · The scholars who read it to you ───────────────── */}
      <section className="bg-cream paper section-y">
        <div className="container-rh">
          <Reveal className="max-w-3xl">
            <span className="section-no">No. 09 — {groundTeam.eyebrow}</span>
            <h2 className="mt-6 h-section text-balance">{groundTeam.head}</h2>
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
                <Reveal key={g.name} delay={(i % 3) * 70}>
                  <div className="flex h-full flex-col rounded-sm border border-line bg-white p-8">
                    <span className="flex h-14 w-14 items-center justify-center rounded-full bg-ink font-display text-lg text-ivory">
                      {initials}
                    </span>
                    <h3 className="mt-6 font-display text-2xl text-ink">{g.name}</h3>
                    <p className="plate-cap mt-1.5 text-gold">{g.role} · {g.region}</p>
                    <p className="mt-4 text-sm leading-relaxed text-slate">{g.note}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ───────────────── No.10 · Dispatches ───────────────── */}
      <section className="section-y">
        <div className="container-rh">
          <Reveal className="max-w-2xl">
            <span className="section-no">No. 10 — Dispatches</span>
            <h2 className="mt-6 h-section text-balance">
              From the field, occasionally.
            </h2>
            <p className="lede mt-6">
              Four notes from the road — a wing of a palace, leopards above
              shepherd villages, a shawl of two hundred and fifty hours, a
              chariot carved from stone.
            </p>
          </Reveal>
          <div className="mt-14 grid gap-10 md:grid-cols-2 md:gap-12">
            {dispatches.map((d, i) => (
              <Reveal key={d.title} delay={(i % 2) * 80}>
                <article className="flex h-full flex-col">
                  <Figure
                    src={d.img}
                    alt={d.title}
                    accent={d.accent}
                    label={d.eyebrow}
                    className="aspect-[5/3] w-full"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <div className="pt-6">
                    <span className="plate-cap text-gold">{d.eyebrow}</span>
                    <h3 className="mt-3 font-display text-2xl text-ink text-balance">
                      {d.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate">
                      {d.line}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────────── No.11 · Voices ───────────────── */}
      <section className="bg-ivory section-y">
        <div className="container-rh">
          <Reveal className="max-w-2xl">
            <span className="section-no">No. 11 — Voices</span>
            <h2 className="mt-6 h-section text-balance">
              Anonymous, by request.
            </h2>
            <p className="lede mt-6">
              Three out of four of our guests choose not to be named. We honour
              that — and reproduce three letters below, unedited, unsigned.
            </p>
          </Reveal>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {voices.map((v, i) => (
              <Reveal key={i} delay={i * 80}>
                <figure className="flex h-full flex-col rounded-sm border border-line bg-cream p-8">
                  <Icon name="quote" className="h-6 w-6 text-gold" />
                  <blockquote className="mt-5 font-display text-lg italic leading-relaxed text-ink">
                    {v.body}
                  </blockquote>
                  <figcaption className="plate-cap mt-6 text-mist">
                    {v.tag}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────────── No.12 · The room ───────────────── */}
      <section id="room" className="bg-cream paper section-y scroll-mt-20">
        <div className="container-rh">
          <SocialWall sectionNo="No. 12 — The room" />
        </div>
      </section>

      {/* ───────────────── No.13 · A note on history ───────────────── */}
      <section className="section-y">
        <div className="container-rh">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-20">
            <Reveal>
              <span className="section-no">No. 13 — A note on history</span>
              <p className="mt-6 font-display text-[clamp(3.5rem,9vw,7rem)] font-light leading-none text-gold">
                {ledger.figure}
              </p>
            </Reveal>
            <Reveal delay={120}>
              <p className="text-xl leading-relaxed text-ink">{ledger.lead}</p>
              <p className="mt-6 text-sm leading-relaxed text-slate">{ledger.body}</p>
              <Link href="/terms" className="link-cta mt-8">
                Open the ledger
                <Icon name="arrowRight" className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ───────────────── Closing · To begin ───────────────── */}
      <section className="bg-ink text-ivory">
        <div className="container-rh py-20 text-center md:py-28">
          <Reveal>
            <span className="section-no justify-center text-goldlight">
              Now that you have read it
            </span>
            <h2 className="mx-auto mt-6 max-w-3xl font-display text-[clamp(2.2rem,5vw,3.8rem)] font-light leading-[1.06] text-ivory text-balance">
              The reading is ours to turn into a journey.
            </h2>
            <p className="mx-auto mt-6 max-w-lg text-ivory/70">
              Tell us which of the seven Indias has your attention. A principal
              will write back, by hand, within twelve hours.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <Link href="/contact" className="btn btn-on-dark">
                Begin a private conversation
                <Icon name="arrowRight" className="h-4 w-4" />
              </Link>
              <Link href="/packages" className="btn btn-ghost-on-dark">
                Browse the chapters
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
