import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { FaqAccordion } from "@/components/FaqAccordion";
import { Reveal } from "@/components/Reveal";
import { Icon } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Questions",
  description:
    "Honest answers on booking, pricing, safety and how the journey works — everything you might want to know before you begin.",
};

export default function FaqsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Questions"
        title="Asked honestly, answered plainly"
        intro="The questions we hear most, answered without marketing. If yours isn't here, we would be glad to talk it through."
      />

      <section className="section-y">
        <div className="container-tight">
          <FaqAccordion />

          <Reveal className="mt-16 rounded-sm border border-line bg-cream p-8 text-center md:p-12">
            <h2 className="font-display text-2xl text-ink md:text-3xl">
              Still wondering about something?
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-sm text-slate">
              Ask us anything — there is no obligation, and we genuinely enjoy
              talking about India.
            </p>
            <Link href="/contact" className="btn btn-primary mt-7">
              Speak to a designer
              <Icon name="arrowRight" className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
