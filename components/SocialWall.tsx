import { socialBuzz, type SocialPost } from "@/lib/data";
import { Figure } from "./Figure";
import { Icon, type IconName } from "./Icons";
import { Reveal } from "./Reveal";

const platformIcon: Record<SocialPost["platform"], IconName> = {
  instagram: "instagram",
  x: "x",
  press: "quote",
};

const platformLabel: Record<SocialPost["platform"], string> = {
  instagram: "Instagram",
  x: "X",
  press: "In the press",
};

function PostCard({ p }: { p: SocialPost }) {
  if (p.platform === "press") {
    return (
      <article className="rounded-sm border border-gold/30 bg-ink p-7 text-ivory">
        <Icon name="quote" className="h-7 w-7 text-goldlight" />
        <p className="mt-4 font-display text-2xl font-light leading-snug">
          {p.text}
        </p>
        <div className="mt-6 flex items-center gap-2 border-t border-ivory/15 pt-4 text-xs uppercase tracking-[0.14em] text-goldlight">
          <span>{p.name}</span>
          <span className="text-ivory/40">·</span>
          <span className="text-ivory/55">{p.handle}</span>
        </div>
      </article>
    );
  }

  return (
    <article className="overflow-hidden rounded-sm border border-line bg-white">
      {p.image && (
        <div className="relative aspect-[4/5] overflow-hidden">
          <Figure
            src={p.image}
            alt={`${p.location ?? "India"} — ${p.name}`}
            label={p.location}
            accent={p.accent}
            className="h-full w-full"
            imgClassName="transition-transform duration-[1.4s] ease-out hover:scale-105"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
          <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-ivory/90 text-ink backdrop-blur">
            <Icon name={platformIcon[p.platform]} className="h-4 w-4" />
          </span>
        </div>
      )}

      <div className="p-5">
        {!p.image && (
          <Icon
            name={platformIcon[p.platform]}
            className="mb-3 h-5 w-5 text-gold"
          />
        )}
        <p className="text-[0.95rem] leading-relaxed text-ink">
          {p.text}
        </p>
        <div className="mt-4 flex items-center justify-between border-t border-line pt-3">
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-cream text-[0.62rem] font-semibold text-gold">
              {p.name
                .split(" ")
                .map((w) => w[0])
                .slice(0, 2)
                .join("")}
            </span>
            <div className="leading-tight">
              <p className="text-xs font-medium text-ink">{p.name}</p>
              <p className="text-[0.7rem] text-mist">{p.handle}</p>
            </div>
          </div>
          {p.meta && (
            <span className="flex items-center gap-1.5 text-[0.7rem] text-mist">
              <Icon
                name={p.platform === "x" ? "message" : "heart"}
                className="h-3.5 w-3.5"
              />
              {p.meta.replace(/ (likes|reposts)$/, "")}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}

export function SocialWall({
  sectionNo = "The room",
}: {
  sectionNo?: string;
}) {
  return (
    <div>
      <Reveal className="mb-12 flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-xl">
          <span className="section-no">{sectionNo}</span>
          <h2 className="mt-6 h-section">What is being said, right now.</h2>
        </div>
        <p className="max-w-xs text-sm leading-relaxed text-slate">
          A wall of present-tense voices on India — gathered from the morning's
          social channels. The country, in the words of the people who are
          standing in it right now.
        </p>
      </Reveal>

      <div className="columns-1 gap-5 sm:columns-2 lg:columns-3">
        {socialBuzz.map((p, i) => (
          <div key={i} className="mb-5 break-inside-avoid">
            <PostCard p={p} />
          </div>
        ))}
      </div>
    </div>
  );
}
