import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { ContactForm } from "@/components/ContactForm";
import { Reveal } from "@/components/Reveal";
import { Icon, type IconName } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Speak to a travel designer who knows India. No call centre, no obligation — a real person, within twenty-four hours.",
};

const details: { icon: IconName; label: string; value: string; href: string }[] =
  [
    {
      icon: "mail",
      label: "Email",
      value: "concierge@planindia.travel",
      href: "mailto:concierge@planindia.travel",
    },
    {
      icon: "phone",
      label: "Phone & WhatsApp",
      value: "+91 98765 43210",
      href: "tel:+919876543210",
    },
    {
      icon: "clock",
      label: "Hours",
      value: "Replies within 24 hours, every day",
      href: "#",
    },
  ];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title={
          <>
            Let&apos;s begin with
            <br />
            <span className="italic text-gold">a conversation</span>
          </>
        }
        intro="Tell us a little about the journey you have in mind. A designer who knows India personally will be in touch — no call centre, no obligation."
      />

      <section className="section-y">
        <div className="container-rh">
          <div className="grid gap-10 lg:grid-cols-[1fr_360px] lg:gap-16">
            <Reveal>
              <ContactForm />
            </Reveal>

            <Reveal delay={120}>
              <div className="space-y-8">
                <div className="space-y-5">
                  {details.map((d) => (
                    <a
                      key={d.label}
                      href={d.href}
                      className="flex items-start gap-4 rounded-sm border border-line bg-white p-5 transition-colors hover:border-ink"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-cream text-gold">
                        <Icon name={d.icon} className="h-5 w-5" />
                      </span>
                      <span>
                        <span className="block text-[0.72rem] font-medium uppercase tracking-[0.14em] text-mist">
                          {d.label}
                        </span>
                        <span className="mt-1 block text-sm text-ink">
                          {d.value}
                        </span>
                      </span>
                    </a>
                  ))}
                </div>

                <div className="rounded-sm border border-line bg-ink p-7 text-ivory">
                  <Icon name="shield" className="h-7 w-7 text-goldlight" />
                  <h3 className="mt-4 font-display text-2xl">
                    Already know what you want?
                  </h3>
                  <p className="mt-3 text-sm text-ivory/65">
                    Skip the conversation and begin booking directly — you can
                    still change everything before anything is confirmed.
                  </p>
                  <a
                    href="/packages"
                    className="btn btn-on-dark mt-6 w-full"
                  >
                    Explore the journeys
                    <Icon name="arrowRight" className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
