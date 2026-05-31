"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Icon } from "./Icons";

const links = [
  { href: "/know-india", label: "Know India" },
  { href: "/packages", label: "Chapters" },
  { href: "/features", label: "The Experience" },
  { href: "/faqs", label: "Questions" },
];

export function Nav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-line bg-ivory/95"
          : "border-b border-transparent bg-ivory/70"
      }`}
    >
      <nav className="container-rh flex h-16 items-center justify-between md:h-[4.5rem]">
        <Link href="/" className="group flex items-baseline gap-2.5" aria-label="Plan India — home">
          <span className="inline-block h-1.5 w-1.5 translate-y-[-2px] rotate-45 bg-gold transition-transform duration-500 group-hover:rotate-[225deg]" />
          <span className="font-display text-xl font-medium tracking-[0.02em] text-ink md:text-[1.6rem]">
            Plan India
          </span>
          <span className="hidden text-[0.58rem] uppercase tracking-[0.24em] text-mist lg:inline">
            · Quietly arranged
          </span>
        </Link>

        {/* Desktop */}
        <div className="hidden items-center gap-10 md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`relative text-[0.72rem] font-medium uppercase tracking-[0.18em] transition-colors hover:text-ink ${
                isActive(l.href) ? "text-ink" : "text-slate"
              }`}
            >
              {l.label}
              {isActive(l.href) && (
                <span className="absolute -bottom-1.5 left-0 h-px w-full bg-gold" />
              )}
            </Link>
          ))}
          <Link href="/contact" className="link-cta">
            Begin a conversation
            <Icon name="arrowRight" className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          className="flex h-10 w-10 items-center justify-center text-ink md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          <Icon name={open ? "close" : "menu"} className="h-6 w-6" />
        </button>
      </nav>

      {/* Mobile panel */}
      <div
        className={`fixed inset-x-0 top-16 z-40 origin-top overflow-hidden bg-ivory transition-[max-height,opacity] duration-500 md:hidden ${
          open ? "max-h-[80vh] opacity-100" : "max-h-0 opacity-0"
        }`}
        style={{ borderTop: open ? "1px solid var(--color-line)" : "none" }}
      >
        <div className="container-rh flex flex-col gap-1 py-6">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`border-b border-line/70 py-4 font-display text-2xl ${
                isActive(l.href) ? "text-gold" : "text-ink"
              }`}
            >
              {l.label}
            </Link>
          ))}
          <Link href="/contact" className="btn btn-primary mt-5 w-full">
            Begin a conversation
            <Icon name="arrowRight" className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </header>
  );
}
