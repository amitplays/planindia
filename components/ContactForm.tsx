"use client";

import { useState } from "react";
import { collections } from "@/lib/data";
import { Icon } from "./Icons";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <div className="flex h-full flex-col items-center justify-center rounded-sm border border-line bg-white p-10 text-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-sage/20 text-sage">
          <Icon name="check" className="h-7 w-7" />
        </span>
        <h3 className="mt-6 font-display text-2xl text-ink">
          Thank you — your note is with us
        </h3>
        <p className="mt-3 max-w-sm text-sm text-slate">
          A travel designer will be in touch within twenty-four hours, usually
          sooner. No automated replies, no call centre — a real person who knows
          India.
        </p>
        <button onClick={() => setSent(false)} className="btn btn-ghost mt-7">
          Send another
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
      className="rounded-sm border border-line bg-white p-7 md:p-9"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="field-label" htmlFor="name">
            Your name
          </label>
          <input id="name" required className="field" placeholder="Full name" />
        </div>
        <div>
          <label className="field-label" htmlFor="email">
            Email
          </label>
          <input
            id="email"
            type="email"
            required
            className="field"
            placeholder="you@email.com"
          />
        </div>
        <div>
          <label className="field-label" htmlFor="phone">
            Phone / WhatsApp
          </label>
          <input
            id="phone"
            className="field"
            placeholder="+1 234 567 8900"
          />
        </div>
        <div>
          <label className="field-label" htmlFor="party">
            Who is travelling
          </label>
          <select id="party" className="field" defaultValue="couple">
            <option value="solo">Just me</option>
            <option value="couple">Two of us</option>
            <option value="family">Family or small group</option>
            <option value="senior">Senior travellers (60+)</option>
          </select>
        </div>
        <div>
          <label className="field-label" htmlFor="interest">
            Interested in
          </label>
          <select id="interest" className="field" defaultValue="">
            <option value="">Help me choose</option>
            {collections.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.name}
              </option>
            ))}
            <option value="custom">A bespoke journey</option>
          </select>
        </div>
        <div>
          <label className="field-label" htmlFor="when">
            Rough timing
          </label>
          <input
            id="when"
            className="field"
            placeholder="e.g. next spring"
          />
        </div>
      </div>

      <div className="mt-5">
        <label className="field-label" htmlFor="message">
          Tell us about the journey you imagine
        </label>
        <textarea
          id="message"
          rows={4}
          className="field resize-none"
          placeholder="Festivals you'd love to see, places you've dreamed of, anything that matters to you…"
        />
      </div>

      <button type="submit" className="btn btn-primary mt-6 w-full sm:w-auto">
        Send to a designer
        <Icon name="arrowRight" className="h-4 w-4" />
      </button>
      <p className="mt-4 text-xs text-mist">
        We reply within twenty-four hours. No spam, no pressure — just genuine
        help planning your journey.
      </p>
    </form>
  );
}
