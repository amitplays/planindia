"use client";

import { useState } from "react";
import { faqCategories } from "@/lib/data";
import { Icon } from "./Icons";

export function FaqAccordion() {
  const [open, setOpen] = useState<string | null>("0-0");

  return (
    <div className="space-y-16">
      {faqCategories.map((cat, ci) => (
        <div key={cat.category}>
          <h2 className="font-display text-2xl text-ink md:text-3xl">
            {cat.category}
          </h2>
          <div className="mt-6 divide-y divide-line border-y border-line">
            {cat.questions.map((item, qi) => {
              const id = `${ci}-${qi}`;
              const isOpen = open === id;
              return (
                <div key={id}>
                  <button
                    onClick={() => setOpen(isOpen ? null : id)}
                    className="flex w-full items-start justify-between gap-6 py-5 text-left"
                    aria-expanded={isOpen}
                  >
                    <span
                      className={`font-display text-lg transition-colors md:text-xl ${
                        isOpen ? "text-gold" : "text-ink"
                      }`}
                    >
                      {item.q}
                    </span>
                    <Icon
                      name="plus"
                      className={`mt-1 h-5 w-5 shrink-0 text-gold transition-transform duration-300 ${
                        isOpen ? "rotate-45" : ""
                      }`}
                    />
                  </button>
                  <div
                    className={`grid transition-all duration-400 ease-out ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="pb-6 pr-10 text-sm leading-relaxed text-slate">
                        {item.a}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
