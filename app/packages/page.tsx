import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { PackagesBrowser } from "@/components/PackagesBrowser";
import { Reveal } from "@/components/Reveal";
import { Icon } from "@/components/Icons";

export const metadata: Metadata = {
  title: "The Journeys",
  description:
    "Thirteen ways to experience India — by city, by region, or by theme. Choose a collection and a level of service, or design your own.",
};

export default function PackagesPage() {
  return (
    <>
      <PageHeader
        eyebrow="The journeys"
        title={
          <>
            The country,
            <br />
            <span className="italic text-gold">in chapters</span>
          </>
        }
        intro="Thirteen ways to read it. Every chapter is fifteen days, fully managed, at the level of service you choose — or close the index and design something entirely your own."
      />

      <section className="section-y">
        <div className="container-rh">
          <Reveal className="mb-12 max-w-2xl">
            <span className="section-no">No. — The index</span>
            <h2 className="mt-5 h-section">Thirteen ways to read it</h2>
          </Reveal>
          <PackagesBrowser />
        </div>
      </section>

      {/* Bespoke band */}
      <section className="bg-ink text-ivory">
        <div className="container-rh py-16 md:py-20">
          <Reveal className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <div className="max-w-xl">
              <span className="eyebrow text-goldlight">Bespoke</span>
              <h2 className="mt-4 font-display text-3xl text-ivory md:text-4xl">
                None of these, exactly?
              </h2>
              <p className="mt-4 text-ivory/65">
                Combine any cities and themes into a single itinerary, at any
                level of service. Bespoke journeys carry a ten-percent design
                surcharge — and no two are ever the same.
              </p>
            </div>
            <Link href="/packages/custom" className="btn btn-on-dark shrink-0">
              Design your own
              <Icon name="arrowRight" className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
