import { Reveal } from "./Reveal";
import { askIndia } from "@/lib/data";

/* The AI, reframed as a standing intelligence rather than a trip gadget.
   A typographic conversation, not a card grid — questions threaded across
   safety, history, culture and the investor's eye, answered anonymously. */
export function AskIndia({ sectionNo }: { sectionNo: string }) {
  return (
    <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
      <Reveal>
        <div className="lg:sticky lg:top-28">
          <span className="section-no text-goldlight">{sectionNo}</span>
          <h2 className="mt-6 h-section text-ivory text-balance">
            {askIndia.head}
          </h2>
          <p className="lede mt-6 text-ivory/65">{askIndia.body}</p>
          <p className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.72rem] uppercase tracking-[0.16em] text-goldlight/80">
            {askIndia.closer.split(".").filter(Boolean).map((part, i, arr) => (
              <span key={part} className="flex items-center gap-3">
                {part.trim()}
                {i < arr.length - 1 && (
                  <span className="text-ivory/25">·</span>
                )}
              </span>
            ))}
          </p>
        </div>
      </Reveal>

      <Reveal delay={120}>
        <div className="border-t border-ivory/12">
          {askIndia.exchanges.map((x, i) => (
            <div
              key={x.q}
              className="border-b border-ivory/12 py-7 first:border-t-0"
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              <div className="flex justify-end">
                <p className="max-w-[85%] rounded-2xl rounded-br-sm bg-goldlight/[0.12] px-4 py-2.5 text-right text-[0.95rem] leading-relaxed text-ivory">
                  {x.q}
                </p>
              </div>
              <div className="mt-3 flex justify-start">
                <div className="max-w-[88%]">
                  <p className="rounded-2xl rounded-bl-sm bg-ivory/[0.05] px-4 py-3 text-[0.95rem] leading-relaxed text-ivory/80">
                    {x.a}
                  </p>
                  <span className="plate-cap mt-2.5 block pl-1 text-goldlight/70">
                    {x.tag}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Reveal>
    </div>
  );
}
