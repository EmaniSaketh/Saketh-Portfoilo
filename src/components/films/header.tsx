"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/content/films";

const LINKS = [
  { id: "work", label: "Work" },
  { id: "services", label: "Services" },
  { id: "pricing", label: "Pricing" },
  { id: "about", label: "About" },
];

export function FilmHeader({ basePath = "" }: { basePath?: string }) {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const fillRef = useRef<HTMLSpanElement>(null);
  const tcRef = useRef<HTMLSpanElement>(null);
  const startHref = basePath ? `${basePath}#pricing` : "/brief";

  /* scroll progress + fake timecode, written straight to the DOM */
  useEffect(() => {
    let raf = 0;

    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(window.scrollY / max, 1) : 0;

      if (fillRef.current) fillRef.current.style.transform = `scaleX(${p})`;

      if (tcRef.current) {
        const frames = Math.round(p * 90 * 24);
        const two = (n: number) => String(n).padStart(2, "0");
        tcRef.current.textContent = `00:${two(Math.floor(frames / 1440) % 60)}:${two(
          Math.floor(frames / 24) % 60,
        )}:${two(frames % 24)}`;
      }

      setScrolled(window.scrollY > 8);
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  /* which section is in view */
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );

    for (const link of LINKS) {
      const el = document.getElementById(link.id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  /* mobile menu locks the page */
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
    <header
      className={`sticky top-0 z-40 border-b transition-colors duration-300 ${
        scrolled
          ? "border-line bg-bg/90 backdrop-blur-md"
          : "border-transparent bg-bg/70 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1120px] items-center justify-between gap-4 px-5 sm:h-[72px] sm:px-8">
        <div className="flex min-w-0 items-center gap-5">
          <a
            href={`${basePath}#home`}
            className="group flex items-center gap-2.5"
            aria-label={`${site.brand.name} — home`}
          >
            <span className="grid h-8 w-8 place-items-center bg-accent transition-transform duration-300 group-hover:rotate-6">
              <svg viewBox="0 0 32 32" className="h-3.5 w-3.5" aria-hidden>
                <path d="M8 5 27 16 8 27Z" fill="#120600" />
              </svg>
            </span>
            <span className="font-display text-[26px] font-black uppercase leading-none tracking-[0.04em] text-ink">
              {site.brand.first}
              <span className="text-accent">{site.brand.second}</span>
            </span>
          </a>

          <span
            ref={tcRef}
            aria-hidden
            className="hidden border-l border-line pl-5 font-mono text-[10px] tabular-nums tracking-[0.08em] text-dim lg:block"
          >
            00:00:00:00
          </span>
        </div>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Sections">
          {LINKS.map((link) => (
            <a
              key={link.id}
              href={`${basePath}#${link.id}`}
              className={`link-line font-mono text-[10px] uppercase tracking-[0.16em] transition-colors ${
                active === link.id ? "text-ink" : "text-muted hover:text-ink"
              }`}
            >
              {link.label}
            </a>
          ))}
          <a
            href={startHref}
            className="inline-flex items-center gap-2 bg-accent px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-on-accent transition-colors hover:bg-accent-soft"
          >
            Start a project
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="film-mobile-nav"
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

      {/* scrub bar */}
      <div className="h-[3px] bg-line" aria-hidden>
        <span
          ref={fillRef}
          className="block h-full w-full origin-left bg-accent"
          style={{ transform: "scaleX(0)" }}
        />
      </div>
    </header>

      {open ? (
        <div
          id="film-mobile-nav"
          className="fixed inset-x-0 bottom-0 top-16 z-30 bg-bg sm:top-[72px] md:hidden"
        >
          <nav className="flex h-full flex-col px-6 py-8" aria-label="Sections">
            {LINKS.map((link) => (
              <a
                key={link.id}
                href={`${basePath}#${link.id}`}
                onClick={() => setOpen(false)}
                className="flex items-baseline gap-4 border-b border-line py-5 font-display text-4xl font-black uppercase tracking-wide text-ink"
              >
                {link.label}
              </a>
            ))}
            <a
              href={startHref}
              onClick={() => setOpen(false)}
              className="mt-8 inline-flex items-center justify-center bg-accent px-5 py-4 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-on-accent"
            >
              Start a project
            </a>
            <p className="mt-auto font-mono text-[10px] uppercase tracking-[0.14em] text-dim">
              {site.location}
            </p>
          </nav>
        </div>
      ) : null}
    </>
  );
}
