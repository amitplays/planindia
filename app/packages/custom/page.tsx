import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { CustomBuilder } from "@/components/CustomBuilder";

export const metadata: Metadata = {
  title: "Design your own journey",
  description:
    "Combine any cities and themes into a single, bespoke fifteen-day journey through India, at any level of service.",
};

export default function CustomPage() {
  return (
    <>
      <PageHeader
        eyebrow="Bespoke"
        title={
          <>
            Design a journey
            <br />
            <span className="italic text-gold">that is only yours</span>
          </>
        }
        intro="Answer a few questions and we will shape a fifteen-day journey around them — any cities, any themes, at the level of service you choose. Bespoke journeys carry a ten-percent design surcharge."
      />
      <section className="section-y">
        <div className="container-rh">
          <CustomBuilder />
        </div>
      </section>
    </>
  );
}
