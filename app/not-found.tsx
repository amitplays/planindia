import Link from "next/link";
import { Icon } from "@/components/Icons";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center">
      <div className="container-rh text-center">
        <span className="eyebrow is-centered">Lost the trail</span>
        <h1 className="mt-5 font-display text-[clamp(3rem,9vw,7rem)] font-light leading-none text-ink">
          404
        </h1>
        <p className="mx-auto mt-5 max-w-md text-slate">
          This page seems to have wandered off the itinerary. Let us guide you
          back to somewhere worth being.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn btn-primary">
            Return home
            <Icon name="arrowRight" className="h-4 w-4" />
          </Link>
          <Link href="/packages" className="btn btn-ghost">
            Explore the journeys
          </Link>
        </div>
      </div>
    </section>
  );
}
