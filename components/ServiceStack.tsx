import { serviceStack } from "@/lib/data";
import { Icon } from "./Icons";
import { Reveal } from "./Reveal";

export function ServiceStack() {
  return (
    <div className="grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
      {serviceStack.map((s, i) => (
        <Reveal key={s.n} delay={(i % 3) * 60}>
          <div className="group flex h-full flex-col bg-ivory p-7 transition-colors duration-500 hover:bg-cream">
            <div className="flex items-center justify-between">
              <span className="folio text-3xl text-ink/15">{s.n}</span>
              <Icon
                name={s.icon}
                className="h-6 w-6 text-gold transition-transform duration-500 group-hover:-translate-y-0.5"
              />
            </div>
            <h3 className="mt-6 font-display text-xl text-ink">{s.head}</h3>
            <p className="mt-2.5 text-sm leading-relaxed text-slate">{s.body}</p>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
