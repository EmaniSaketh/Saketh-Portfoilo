"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { site } from "@/content/site";

const SECTIONS = [
  { id: "about", label: "About" },
  { id: "work", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );

    for (const section of SECTIONS) {
      const el = document.getElementById(section.id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
          scrolled
            ? "border-line bg-bg/80 backdrop-blur-md"
            : "border-transparent bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-[68px] max-w-[1180px] items-center justify-between px-5 sm:px-8">
          <Link
            href="/"
            className="font-mono text-[13px] tracking-[0.2em] text-ink"
            aria-label={`${site.name} — home`}
          >
            ES<span className="text-accent">.</span>
          </Link>

          <nav className="hidden items-center gap-7 md:flex" aria-label="Sections">
            {SECTIONS.map((section) => (
              <a
                key={section.id}
                href={`/#${section.id}`}
                className={`link-line font-mono text-[10.5px] uppercase tracking-[0.14em] transition-colors ${
                  active === section.id ? "text-ink" : "text-muted hover:text-ink"
                }`}
              >
                {section.label}
              </a>
            ))}
            <a
              href={site.cvUrl}
              download
              data-cursor-label="CV"
              className="border border-line bg-panel-2 px-3.5 py-2 font-mono text-[10.5px] uppercase tracking-[0.14em] text-ink transition-colors hover:border-accent hover:text-accent"
            >
              CV ↓
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            className="flex h-9 w-9 flex-col items-center justify-center gap-[5px] border border-line md:hidden"
          >
            <span
              className={`h-px w-4 bg-ink transition-transform duration-300 ${
                open ? "translate-y-[3px] rotate-45" : ""
              }`}
            />
            <span
              className={`h-px w-4 bg-ink transition-transform duration-300 ${
                open ? "-translate-y-[3px] -rotate-45" : ""
              }`}
            />
          </button>
        </div>
      </header>

      {/* mobile menu */}
      <div
        className={`fixed inset-0 z-40 bg-bg/97 backdrop-blur-sm transition-opacity duration-300 md:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <nav className="flex h-full flex-col justify-center gap-2 px-8" aria-label="Sections">
          {SECTIONS.map((section, i) => (
            <a
              key={section.id}
              href={`/#${section.id}`}
              onClick={() => setOpen(false)}
              className="flex items-baseline gap-4 border-b border-line-soft py-4 font-display text-3xl tracking-tight text-ink"
            >
              <span className="font-mono text-[10px] text-dim">0{i + 1}</span>
              {section.label}
            </a>
          ))}
          <a
            href={site.cvUrl}
            download
            className="mt-6 font-mono text-[11px] uppercase tracking-[0.14em] text-accent"
          >
            Download CV ↓
          </a>
        </nav>
      </div>
    </>
  );
}
