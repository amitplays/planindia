import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "The terms of service, privacy commitments and cancellation policy for Plan India journeys.",
};

const sections = [
  {
    id: "terms",
    title: "Terms of Service",
    intro:
      "These terms govern the planning and delivery of every Plan India journey. By confirming a booking you agree to them.",
    blocks: [
      {
        h: "1 · What we provide",
        p: "Plan India is a private travel concierge. We design and manage bespoke journeys through India — accommodation, ground transport, domestic flights, guiding, dining, experiences, the Plan India app and round-the-clock support, at the level of service you select. International flights, personal shopping, gratuities and items of a personal nature are arranged on request and billed separately unless expressly stated.",
      },
      {
        h: "2 · Booking & payment",
        p: "A journey is confirmed only once your itinerary is approved and the agreed deposit is received. The balance is due ninety days before departure, or in full if booking within ninety days. Prices are quoted per person for a fifteen-day journey and are held for thirty days from the date of quotation. Bespoke journeys carry a ten-percent design surcharge over the comparable fixed collection.",
      },
      {
        h: "3 · Changes by you",
        p: "Foundation permits reasonable adjustments; Signature several major changes; Ultra unlimited changes, including mid-journey. We will always seek to accommodate a request, though third-party costs already committed (non-refundable hotel nights, flights or event access) may apply.",
      },
      {
        h: "4 · Changes by us",
        p: "Occasionally a property, route or experience must change for reasons beyond our control — weather, closures or safety. Where this happens we will substitute an equivalent or superior arrangement at no additional cost, and tell you in advance whenever possible.",
      },
      {
        h: "5 · Your responsibilities",
        p: "You are responsible for holding a valid passport and any required visas (we assist throughout), for disclosing medical or dietary needs in advance, and for comprehensive travel insurance, which is a condition of travel on every journey.",
      },
      {
        h: "6 · Liability",
        p: "We select every supplier with great care and inspect them personally. We are not, however, liable for loss or injury arising from circumstances beyond our reasonable control. Nothing in these terms limits liability for death or personal injury caused by our negligence, or for fraud.",
      },
    ],
  },
  {
    id: "privacy",
    title: "Privacy",
    intro:
      "Discretion is part of the service. We collect only what we need to plan and protect your journey, and we never sell your data.",
    blocks: [
      {
        h: "What we hold",
        p: "Contact details, travel preferences, passport and visa information, and the data required to deliver safety features in the app, including — only with your consent and only during your journey — your live location, shared exclusively with your assigned team.",
      },
      {
        h: "How we use it",
        p: "Solely to design, deliver and safeguard your journey, and to communicate with you about it. We do not sell or rent personal data, and we do not share it with third parties except the suppliers directly delivering your trip.",
      },
      {
        h: "Your control",
        p: "You may request access to, correction of, or deletion of your data at any time by writing to concierge@planindia.travel. Location sharing can be switched off in the app at any moment; safety features depending on it will simply pause.",
      },
    ],
  },
  {
    id: "cancellation",
    title: "Cancellation Policy",
    intro:
      "Plans change. Our policy is designed to be as fair as the commitments we make to secure your journey allow.",
    blocks: [
      {
        h: "If you cancel",
        p: "More than 90 days before departure: full refund less any non-recoverable third-party deposits. 90–60 days: 75% refunded. 60–30 days: 50% refunded. Within 30 days: non-refundable, as guides, palaces and flights are by then fully committed on your behalf.",
      },
      {
        h: "Rebooking",
        p: "In place of cancelling, you may move your dates once at no charge if more than sixty days remain before departure, subject to availability and any seasonal price difference.",
      },
      {
        h: "If we cancel",
        p: "In the rare event we must cancel a journey outright for reasons within our control, you will receive a full refund. We strongly recommend insurance that covers cancellation for personal reasons, which our policy cannot.",
      },
    ],
  },
];

export default function TermsPage() {
  return (
    <>
      <PageHeader
        eyebrow="The fine print, kept clear"
        title="Terms & Conditions"
        intro="Plainly written, because trust is the whole point. Last updated this year."
      />

      <section className="section-y">
        <div className="container-rh">
          <div className="grid gap-12 lg:grid-cols-[200px_1fr] lg:gap-16">
            <aside className="lg:relative">
              <nav className="lg:sticky lg:top-28">
                <p className="field-label">On this page</p>
                <ul className="space-y-2">
                  {sections.map((s) => (
                    <li key={s.id}>
                      <a
                        href={`#${s.id}`}
                        className="text-sm text-slate transition-colors hover:text-gold"
                      >
                        {s.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </aside>

            <div className="max-w-2xl space-y-16">
              {sections.map((s) => (
                <div key={s.id} id={s.id} className="scroll-mt-28">
                  <h2 className="h-section text-3xl md:text-4xl">{s.title}</h2>
                  <p className="lede mt-4">{s.intro}</p>
                  <div className="mt-8 space-y-7">
                    {s.blocks.map((b) => (
                      <div key={b.h}>
                        <h3 className="font-display text-xl text-ink">{b.h}</h3>
                        <p className="mt-2 text-sm leading-relaxed text-slate">
                          {b.p}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
