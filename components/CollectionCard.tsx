import Link from "next/link";
import type { Collection } from "@/lib/data";
import { Figure } from "./Figure";
import { Icon } from "./Icons";

export function CollectionCard({ c }: { c: Collection }) {
  return (
    <Link
      href={`/packages/${c.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-sm border border-line bg-white transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_24px_60px_-30px_rgba(27,24,19,0.35)]"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <Figure
          src={c.image}
          alt={c.name}
          label={c.name}
          accent={c.accent}
          className="h-full w-full"
          imgClassName="transition-transform duration-[1.2s] ease-out group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent" />
        <span className="absolute left-4 top-4 rounded-full bg-ivory/90 px-3 py-1 text-[0.65rem] font-medium uppercase tracking-[0.16em] text-ink backdrop-blur">
          {c.family}
        </span>
        <span className="absolute bottom-4 left-4 text-[0.72rem] font-medium uppercase tracking-[0.16em] text-ivory/90">
          {c.days}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-[family-name:var(--font-cormorant)] text-2xl text-ink">
          {c.name}
        </h3>
        <p className="mt-1 text-sm italic text-gold">{c.tagline}</p>
        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-slate">
          {c.blurb}
        </p>

        <div className="mt-5 flex flex-wrap gap-1.5">
          {c.cities.slice(0, 4).map((city) => (
            <span
              key={city}
              className="rounded-full border border-line px-2.5 py-1 text-[0.68rem] tracking-wide text-slate"
            >
              {city}
            </span>
          ))}
        </div>

        <div className="mt-auto flex items-center gap-2 pt-6 text-[0.78rem] font-medium uppercase tracking-[0.14em] text-ink">
          Explore
          <Icon
            name="arrowRight"
            className="h-4 w-4 text-gold transition-transform duration-500 group-hover:translate-x-1"
          />
        </div>
      </div>
    </Link>
  );
}
