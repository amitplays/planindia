"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { Figure } from "@/components/Figure";
import { Icon } from "@/components/Icons";

/* the words the tagline cycles through */
const KINETIC = ["taken care of.", "yours alone.", "unhurried.", "in private."];

/* a loose pile of printed photographs, dropped on the table and overlapping.
   positions are percentages inside the pile frame; each lifts and straightens
   on hover so any one can be brought to the top of the stack. */
/* the marquee places only — monuments and landscapes, no interiors.
   ordered from the outside in: corners and edges settle first, the centre of
   the stack lands last, so the pile assembles toward the photograph on top */
const PILE = [
  {
    src: "/img/himalaya.jpg",
    alt: "The high Himalaya, Ladakh",
    label: "Ladakh",
    desc: "Himalayan high desert of cliffside Buddhist monasteries",
    at: "left-[-4%] top-[-3%]",
    rot: "-9deg",
    step: "-26px",
    z: "z-[10]",
    delay: "0.4s",
  },
  {
    src: "/img/jaipur.jpg",
    alt: "The pink city of Jaipur",
    label: "Jaipur",
    desc: "Rajasthan's pink city of palaces and forts",
    at: "left-[62%] top-[-4%]",
    rot: "8deg",
    step: "26px",
    z: "z-[11]",
    delay: "0.5s",
  },
  {
    src: "/img/sacred.jpg",
    alt: "India Gate at dusk, New Delhi",
    label: "Delhi",
    desc: "India Gate, the capital's grand war memorial",
    at: "left-[63%] top-[60%]",
    rot: "-7deg",
    step: "26px",
    z: "z-[12]",
    delay: "0.6s",
  },
  {
    src: "/img/goldentemple.jpg",
    alt: "The Golden Temple at Amritsar",
    label: "Amritsar",
    desc: "The Golden Temple, holiest shrine of Sikhism",
    at: "left-[-5%] top-[61%]",
    rot: "7deg",
    step: "-26px",
    z: "z-[13]",
    delay: "0.7s",
  },
  {
    src: "/img/backwaters.jpg",
    alt: "The Kerala backwaters at dusk",
    label: "Kerala",
    desc: "Palm-lined backwaters of India's tropical south",
    at: "left-[-7%] top-[29%]",
    rot: "5deg",
    step: "-28px",
    z: "z-[14]",
    delay: "0.8s",
  },
  {
    src: "/img/jodhpur.jpg",
    alt: "The blue city beneath Mehrangarh",
    label: "Jodhpur",
    desc: "The blue city below mighty Mehrangarh fort",
    at: "left-[66%] top-[29%]",
    rot: "-5deg",
    step: "28px",
    z: "z-[15]",
    delay: "0.9s",
  },
  {
    src: "/img/hampi2.jpg",
    alt: "The stone chariot among the ruins of Hampi",
    label: "Hampi",
    desc: "Vijayanagara ruins, a UNESCO World Heritage site",
    at: "left-[30%] top-[-6%]",
    rot: "3deg",
    step: "-22px",
    z: "z-[16]",
    delay: "1s",
  },
  {
    src: "/img/kolkata.jpg",
    alt: "The Victoria Memorial, Calcutta",
    label: "Calcutta",
    desc: "The Victoria Memorial, marble pride of Bengal",
    at: "left-[30%] top-[64%]",
    rot: "-4deg",
    step: "22px",
    z: "z-[17]",
    delay: "1.1s",
  },
  {
    src: "/img/ellora.jpg",
    alt: "The Kailasa temple carved from rock at Ellora",
    label: "Ellora",
    desc: "Rock-cut cave temples, a UNESCO heritage site",
    at: "left-[10%] top-[30%]",
    rot: "4deg",
    step: "-22px",
    z: "z-[30]",
    delay: "1.25s",
  },
  {
    src: "/img/taj.jpg",
    alt: "The Taj Mahal at first light",
    label: "Agra",
    desc: "The Taj Mahal, a UNESCO World Heritage wonder",
    at: "left-[42%] top-[30%]",
    rot: "-2deg",
    step: "22px",
    z: "z-[40]",
    delay: "1.4s",
  },
];

function Print({
  item,
  active,
  onActivate,
}: {
  item: (typeof PILE)[number];
  active: boolean;
  onActivate: () => void;
}) {
  return (
    <figure
      onMouseEnter={onActivate}
      className={`group absolute w-[39%] ${item.at} ${
        active ? "z-[70]" : item.z
      } transition-[z-index] delay-[280ms] duration-0`}
    >
      {/* the label, in the black pill voice of the primary action. it rides
          above the card, upright, and stays while the photo is lifted */}
      <div
        className={`pointer-events-none absolute bottom-full left-1/2 z-10 mb-3 w-[16rem] -translate-x-1/2 rounded-2xl bg-ink px-4 py-3 text-left text-ivory shadow-[0_18px_40px_-24px_rgba(27,24,19,0.85)] transition-all duration-300 ease-out ${
          active ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0"
        }`}
      >
        <span className="flex items-center gap-2">
          <Icon name="diamond" className="h-3 w-3 shrink-0 text-gold" />
          <span className="text-[0.6rem] font-medium uppercase tracking-[0.2em]">
            {item.label}
          </span>
        </span>
        <span className="mt-1.5 block text-[0.72rem] leading-snug text-mist">
          {item.desc}
        </span>
      </div>

      <div className="cover-plate-in" style={{ animationDelay: item.delay }}>
        <div
          className={`cover-tilt ${active ? "is-lifted" : ""}`}
          style={
            {
              "--rest-rot": item.rot,
              "--step-x": item.step,
            } as React.CSSProperties
          }
        >
          {/* the printed photo: a clean ivory mat with a soft drop shadow */}
          <div
            className={`relative rounded-[1px] bg-[#fcfaf6] p-[7px] pb-[10px] ring-1 ring-line transition-shadow duration-500 ${
              active
                ? "shadow-[0_44px_88px_-34px_rgba(27,24,19,0.72)]"
                : "shadow-[0_26px_52px_-26px_rgba(27,24,19,0.6)]"
            }`}
          >
            <div className="relative aspect-[4/5] overflow-hidden bg-cream">
              <Figure
                src={item.src}
                alt={item.alt}
                accent="gold"
                className="h-full w-full"
                imgClassName="kenburns"
                sizes="22vw"
                priority
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/20 to-transparent" />
            </div>
          </div>
        </div>
      </div>
    </figure>
  );
}

/* the primary action — a still button, no cursor lean */
function Magnetic({
  children,
  className,
  href,
}: {
  children: React.ReactNode;
  className?: string;
  href: string;
}) {
  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}

export function HeroCover({
  volume,
  season,
  coords,
  studio,
}: {
  volume: string;
  season: string;
  coords: string;
  studio: string;
}) {
  const reduce = useReducedMotion();

  // the print the user last brought to the top — it stays lifted after the
  // cursor leaves, as though set down on top of the pile
  const [lifted, setLifted] = useState<string | null>(null);

  // while the cursor is over the pile, the guest is in control; the automatic
  // cycle stands down and lets the hover decide which print sits on top
  const [hovering, setHovering] = useState(false);

  // with no cursor on the pile, a print is brought to the front at random every
  // few seconds — the same lift-and-label as a hover, but unattended, like a
  // carousel quietly turning the stack over for you
  useEffect(() => {
    if (reduce || hovering) return;
    const t = setInterval(() => {
      setLifted((cur) => {
        let next = cur;
        while (next === cur) {
          next = PILE[Math.floor(Math.random() * PILE.length)].src;
        }
        return next;
      });
    }, 2600);
    return () => clearInterval(t);
  }, [reduce, hovering]);

  // kinetic word cycle
  const [i, setI] = useState(0);
  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => setI((v) => (v + 1) % KINETIC.length), 2800);
    return () => clearInterval(t);
  }, [reduce]);

  return (
    <section className="hero-grain cover-cursor relative flex min-h-[calc(100svh-4rem)] flex-col overflow-hidden bg-ivory md:min-h-[calc(100svh-4.5rem)]">
      {/* drawn frame */}
      <div className="hero-settle pointer-events-none absolute inset-3 z-0 hidden rounded-sm border border-gold/20 md:block lg:inset-6" />

      {/* the pile of printed photographs, clustered to the right */}
      <div className="pointer-events-none absolute right-[2%] top-1/2 z-[15] hidden h-[37rem] w-[35rem] max-w-[48vw] -translate-y-1/2 lg:block xl:right-[4%]">
        <div
          className="pointer-events-auto relative h-full w-full"
          onMouseEnter={() => setHovering(true)}
          onMouseLeave={() => setHovering(false)}
        >
          {PILE.map((p) => (
            <Print
              key={p.src}
              item={p}
              active={lifted === p.src}
              onActivate={() => setLifted(p.src)}
            />
          ))}
        </div>
      </div>

      <div className="container-rh relative z-10 flex flex-1 flex-col">
        {/* the tagline, centre stage */}
        <div className="flex flex-1 flex-col justify-center py-10">
          <span
            className="eyebrow hero-settle"
            style={{ animationDelay: "0.25s" }}
          >
            A private India
          </span>

          <h1 className="mt-5 max-w-[18ch] font-display font-light leading-[0.95] tracking-[-0.01em] text-ink text-[clamp(2.8rem,7vw,6.2rem)]">
            <span className="hero-mask">
              <span style={{ animationDelay: "0.3s" }}>India,</span>
            </span>
            <span className="hero-mask">
              <span style={{ animationDelay: "0.42s" }}>entirely</span>
            </span>
            {/* the kinetic line — the one thing that must move */}
            <span className="relative block min-h-[1.05em] overflow-hidden pb-[0.12em]">
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={KINETIC[i]}
                  initial={
                    reduce ? false : { y: "108%", filter: "blur(8px)", opacity: 0 }
                  }
                  animate={{ y: 0, filter: "blur(0px)", opacity: 1 }}
                  exit={
                    reduce ? undefined : { y: "-70%", filter: "blur(8px)", opacity: 0 }
                  }
                  transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                  className="block italic text-gold"
                >
                  {KINETIC[i]}
                </motion.span>
              </AnimatePresence>
            </span>
          </h1>

          <p
            className="lede hero-settle mt-7 max-w-md"
            style={{ animationDelay: "0.85s" }}
          >
            One fully managed journey at a time. Fifteen days, every detail
            arranged in advance, for a single private party and no one after
            them.
          </p>

          {/* two clear actions */}
          <div
            className="hero-settle mt-9 flex flex-col items-start gap-x-8 gap-y-5 sm:flex-row sm:items-center"
            style={{ animationDelay: "1s" }}
          >
            <Magnetic
              href="/contact"
              className="group relative inline-flex items-center gap-4 overflow-hidden rounded-full bg-ink py-2 pl-2 pr-7 text-ivory"
            >
              <span className="relative z-10 flex h-11 w-11 items-center justify-center rounded-full bg-gold text-ink transition-transform duration-500 group-hover:rotate-[8deg]">
                <Icon name="feather" className="h-5 w-5" />
              </span>
              <span className="relative z-10 text-[0.72rem] font-medium uppercase tracking-[0.2em]">
                Begin a private conversation
              </span>
            </Magnetic>

            <Link
              href="/features"
              className="group inline-flex items-center gap-3 text-[0.72rem] font-medium uppercase tracking-[0.2em] text-ink"
            >
              <span className="relative">
                See how a journey is planned
                <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-gold transition-transform duration-500 ease-out group-hover:scale-x-100" />
              </span>
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-slate transition-colors duration-500 group-hover:border-gold group-hover:text-gold">
                <Icon
                  name="arrowRight"
                  className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-0.5"
                />
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
