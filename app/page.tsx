import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { Figure } from "@/components/Figure";
import { Icon } from "@/components/Icons";
import { AppShowcase } from "@/components/AppShowcase";
import { HeroCover } from "@/components/HeroCover";
import { AskIndia } from "@/components/AskIndia";
import {
  masthead,
  notWeAre,
  worries,
  offer,
  occasions,
  journeyHow,
  principals,
  investment,
  discretion,
} from "@/lib/data";

export default function Home() {
  return (
    <>
      {/* ───────────────── No.01 · The cover ─────────────────
          A type-led, kinetic folio cover (client component): the brand
          tagline cycles, framed plates drift with the cursor, bespoke
          magnetic actions. Mobile-first, motion-library driven. */}
      <HeroCover
        volume={masthead.volume}
        season={masthead.season}
        coords={masthead.coords}
        studio={masthead.studio}
      />

      {/* ── The volume, in brief — what we offer, on the established grid ── */}
      <section className="bg-cream paper">
        <div className="container-rh py-11 md:py-14">
          <p className="section-no mb-7">The volume, in brief</p>
          <div className="grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {offer.map((o, i) => (
              <Reveal key={o.label} delay={(i % 4) * 70}>
                <div className="flex h-full items-start gap-4 bg-cream p-6">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/30 text-gold">
                    <Icon name={o.icon} className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-display text-lg text-ink">{o.label}</p>
                    <p className="mt-1 text-sm leading-relaxed text-slate">{o.line}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────────── No.02 · A clarification ───────────────── */}
      <section className="section-y">
        <div className="container-rh">
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <Reveal>
              <div className="lg:sticky lg:top-28">
                <span className="section-no">No. 02 — A clarification</span>
                <h2 className="mt-6 h-section text-balance">
                  Before anything else, what we are not.
                </h2>
                <p className="lede mt-6">
                  Four things we are often mistaken for, and are not. The
                  distinction is the whole of our work.
                </p>
              </div>
            </Reveal>
            <div>
              {notWeAre.map((item, i) => (
                <Reveal key={item.n} delay={i * 70}>
                  <div className="grid grid-cols-[auto_1fr] gap-5 border-t border-line py-7 first:border-t-0 first:pt-0">
                    <span className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/30 text-gold">
                      <Icon name={item.icon} className="h-5 w-5" />
                    </span>
                    <div>
                      <div className="flex items-baseline gap-3">
                        <span className="font-display text-base text-gold/60">{item.n}</span>
                        <h3 className="font-display text-2xl text-ink">{item.head}</h3>
                      </div>
                      <p className="mt-2.5 max-w-xl text-[0.95rem] leading-relaxed text-slate">
                        {item.body}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── An invitation to read the country, before deciding on it ── */}
      <section className="bg-ink text-ivory">
        <div className="container-rh py-14 md:py-16">
          <Reveal>
            <div className="grid gap-8 lg:grid-cols-[1.4fr_auto] lg:items-center lg:gap-16">
              <div>
                <span className="section-no text-goldlight">Before you decide</span>
                <h2 className="mt-5 font-display text-3xl font-light leading-[1.08] text-ivory text-balance md:text-4xl">
                  Get to know India first. There is no one India; there are seven.
                </h2>
                <p className="lede mt-5 max-w-xl text-ivory/65">
                  A page we wrote for the guest who reads before they go: how the
                  land divides, what each region eats, the languages and faiths
                  you will hear, and the few customs worth carrying.
                </p>
              </div>
              <Link href="/know-india" className="btn btn-gold shrink-0">
                Know India
                <Icon name="arrowRight" className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ───────────────── No.03 · Travel without worry ───────────────── */}
      <section className="bg-cream paper section-y">
        <div className="container-rh">
          <Reveal className="max-w-2xl">
            <span className="section-no">No. 03 — Travel without worry</span>
            <h2 className="mt-6 h-section text-balance">
              The reasons people hesitate, answered before you ask.
            </h2>
            <p className="lede mt-6">
              India rewards those who are looked after. Most who hesitate do so
              for one of six reasons — and each has a real answer, not a
              reassurance.
            </p>
          </Reveal>
          <div className="mt-14 grid gap-px overflow-hidden rounded-sm border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {worries.map((w, i) => (
              <Reveal key={i} delay={(i % 3) * 80}>
                <div className="h-full bg-cream p-8">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/30 text-gold">
                    <Icon name={w.icon} className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 font-display text-2xl text-ink">{w.fear}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate">{w.answer}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────────── No.04 · Most come for a reason ───────────────── */}
      <section className="section-y">
        <div className="container-rh">
          <Reveal className="max-w-2xl">
            <span className="section-no">No. 04 — Most come for a reason</span>
            <h2 className="mt-6 h-section text-balance">
              The journeys people remember are rarely just holidays.
            </h2>
            <p className="lede mt-6">
              Tell us the occasion. We design around it — and, where it is a
              surprise, we keep it entirely secret until the moment.
            </p>
          </Reveal>
          <div className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {occasions.map((o, i) => (
              <Reveal key={o.title} delay={(i % 3) * 60}>
                <div className="group relative h-full min-h-[16rem] overflow-hidden rounded-sm bg-ink">
                  <Figure
                    src={o.img}
                    alt={o.title}
                    accent="gold"
                    className="absolute inset-0 h-full w-full opacity-45 transition-opacity duration-700 group-hover:opacity-60"
                    imgClassName="transition-transform duration-[1.5s] ease-out group-hover:scale-105"
                    sizes="(max-width: 1024px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/75 to-ink/25" />
                  <div className="relative flex h-full flex-col p-8">
                    <span className="flex h-11 w-11 items-center justify-center rounded-full border border-goldlight/40 text-goldlight">
                      <Icon name={o.icon} className="h-5 w-5" />
                    </span>
                    <h3 className="mt-auto pt-10 font-display text-2xl text-ivory">
                      {o.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ivory/70">
                      {o.line}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────────── No.05 · How a journey is built ───────────────── */}
      <section className="bg-cream section-y">
        <div className="container-rh">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="section-no justify-center">No. 05 — How a journey is built</span>
            <h2 className="mt-6 h-section">Four steps, and a relationship</h2>
          </Reveal>
          <div className="mt-14 grid gap-px overflow-hidden border border-line bg-line md:grid-cols-2 lg:grid-cols-4">
            {journeyHow.map((s, i) => (
              <Reveal key={s.n} delay={i * 70}>
                <div className="flex h-full flex-col bg-cream p-8">
                  <div className="flex items-center justify-between">
                    <span className="folio text-5xl text-ink/12">{s.n}</span>
                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/30 text-gold">
                      <Icon name={s.icon} className="h-5 w-5" />
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-2xl text-ink">{s.step}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate">{s.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────────── No.06 · Ask India (the intelligence) ───────────────── */}
      <section className="bg-ink text-ivory section-y">
        <div className="container-rh">
          <AskIndia sectionNo="No. 06 — Ask India" />

          <Reveal className="mt-20 border-t border-ivory/12 pt-16">
            <p className="plate-cap mb-8 text-ivory/45">
              And on the ground — the same intelligence, in your hand
            </p>
            <AppShowcase />
          </Reveal>
        </div>
      </section>

      {/* ───────────────── No.07 · The principals ───────────────── */}
      <section className="section-y">
        <div className="container-rh">
          <Reveal className="max-w-2xl">
            <span className="section-no">No. 07 — The principals</span>
            <h2 className="mt-6 h-section text-balance">
              You will speak to one of three principals.
            </h2>
            <p className="lede mt-6">
              Not a call centre, not a brand voice. The people who design your
              journey are the people who answer the telephone — and who you will
              meet, in India.
            </p>
          </Reveal>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {principals.map((p, i) => (
              <Reveal key={p.name} delay={i * 80}>
                <div className="flex h-full flex-col rounded-sm border border-line bg-white p-8">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-ink font-display text-lg text-ivory">
                    {p.initials}
                  </span>
                  <h3 className="mt-6 font-display text-2xl text-ink">{p.name}</h3>
                  <p className="plate-cap mt-1.5 text-gold">{p.role} · {p.city}</p>
                  <p className="mt-4 text-sm leading-relaxed text-slate">{p.bio}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────────── No.08 · The investment ───────────────── */}
      <section className="bg-ink text-ivory section-y">
        <div className="container-rh">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            <Reveal>
              <span className="section-no text-goldlight">No. 08 — What is included</span>
              <h2 className="mt-6 h-section text-ivory text-balance">{investment.header}</h2>
              <p className="lede mt-6 text-ivory/65">{investment.inclusive}</p>
              <p className="mt-8 text-sm text-ivory/55">{investment.after}</p>
              <div className="mt-9 flex flex-wrap gap-3">
                <Link href="/contact" className="btn btn-on-dark">
                  Begin a private conversation
                  <Icon name="arrowRight" className="h-4 w-4" />
                </Link>
                <Link href="/features" className="btn btn-ghost-on-dark">
                  See the three levels
                </Link>
              </div>
            </Reveal>
            <Reveal delay={120}>
              <div className="grid gap-px overflow-hidden rounded-sm border border-ivory/12 bg-ivory/12">
                {investment.ratio.map((r) => (
                  <div key={r.label} className="flex items-baseline gap-6 bg-ink p-7">
                    <span className="font-display text-4xl text-ivory md:text-5xl">{r.stat}</span>
                    <span className="text-sm leading-relaxed text-ivory/60">{r.label}</span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ───────────────── No.09 · On discretion ───────────────── */}
      <section className="bg-ink text-ivory section-y">
        <div className="container-rh">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            <Reveal>
              <span className="section-no text-goldlight">
                No. 09 — {discretion.eyebrow}
              </span>
              <h2 className="mt-6 font-display text-2xl italic leading-snug text-ivory text-balance md:text-3xl">
                &ldquo;{discretion.head}&rdquo;
              </h2>
              <p className="lede mt-6 text-ivory/65">{discretion.body}</p>
            </Reveal>
            <Reveal delay={120}>
              <div className="border-t border-ivory/12">
                {discretion.rows.map((r) => (
                  <div
                    key={r.label}
                    className="grid grid-cols-1 gap-2 border-b border-ivory/12 py-5 md:grid-cols-[9rem_1fr] md:gap-6"
                  >
                    <span className="plate-cap text-goldlight">{r.label}</span>
                    <p className="text-sm leading-relaxed text-ivory/75">{r.body}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ───────────────── No.10 · To begin ───────────────── */}
      <section className="relative overflow-hidden">
        <Figure
          src="/img/varanasi.jpg"
          alt="Varanasi at dawn"
          accent="wine"
          label="India"
          className="absolute inset-0 h-full w-full"
        />
        <div className="absolute inset-0 bg-ink/82" />
        <div className="container-rh relative z-10 py-24 text-center md:py-32">
          <Reveal>
            <span className="section-no justify-center text-goldlight">No. 10 — To begin</span>
            <h2 className="mx-auto mt-6 max-w-3xl font-display text-[clamp(2.4rem,5.5vw,4.4rem)] font-light leading-[1.04] text-ivory text-balance">
              Write, and a principal will write back.
            </h2>
            <p className="mx-auto mt-6 max-w-lg text-ivory/70">
              No sales call. No itinerary in your inbox the next morning. A real
              letter, by hand, within twelve hours.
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
            <p className="mt-12 plate-cap text-ivory/45">{masthead.cities}</p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
