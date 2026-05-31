import Link from "next/link";
import { Icon } from "./Icons";
import { masthead, studios } from "@/lib/data";

const columns = [
  {
    heading: "Plan",
    links: [
      { href: "/packages", label: "Chapters" },
      { href: "/features", label: "The service stack" },
      { href: "/features#app", label: "The app" },
      { href: "/features", label: "The investment" },
    ],
  },
  {
    heading: "Read",
    links: [
      { href: "/packages", label: "Wonders" },
      { href: "/#room", label: "Voices" },
      { href: "/terms", label: "A reckoning" },
      { href: "/contact", label: "The studio" },
    ],
  },
  {
    heading: "House",
    links: [
      { href: "/faqs", label: "Frequently asked" },
      { href: "/contact", label: "Contact" },
      { href: "/terms", label: "Legal" },
      { href: "/terms#privacy", label: "Privacy" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-ink text-ivory">
      <div className="container-rh py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" className="flex items-center gap-2.5">
              <span className="inline-block h-2 w-2 rotate-45 bg-gold" />
              <span className="font-display text-2xl font-medium tracking-wide">
                Plan India
              </span>
            </Link>
            <p className="masthead mt-5 text-ivory/45">
              India · quietly arranged · MMXXVI
            </p>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-ivory/55">
              A software and travel-design studio. We design a small number of
              private journeys through India each year — and conduct every one of
              them ourselves.
            </p>
            <div className="mt-6 flex gap-3">
              {(["instagram", "globe", "message"] as const).map((n) => (
                <a
                  key={n}
                  href="#"
                  aria-label={n}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-ivory/15 text-ivory/70 transition-colors hover:border-gold hover:text-gold"
                >
                  <Icon name={n} className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.heading}>
              <h4 className="plate-cap text-gold">{col.heading}</h4>
              <ul className="mt-5 space-y-3">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="text-sm text-ivory/60 transition-colors hover:text-ivory"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* studios */}
        <div className="mt-14 grid gap-6 border-t border-ivory/10 pt-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="plate-cap text-ivory/45">Studios</p>
          </div>
          {studios.map((s) => (
            <div key={s.city}>
              <p className="font-display text-lg text-ivory">{s.city}</p>
              <p className="text-sm text-ivory/50">{s.area}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-ivory/10 pt-7 text-xs text-ivory/40 md:flex-row md:items-center md:justify-between">
          <a
            href="mailto:concierge@planindia.travel"
            className="transition-colors hover:text-ivory"
          >
            concierge@planindia.travel
          </a>
          <p className="max-w-2xl leading-relaxed">
            Plan India Technologies Pvt. Ltd. is a software and travel-design
            company headquartered in Mumbai. We do not own or operate the hotels,
            airlines or vehicles in any itinerary; bookings are made as your
            disclosed agent.
          </p>
          <p>© MMXXVI · {masthead.coords}</p>
        </div>
      </div>
    </footer>
  );
}
