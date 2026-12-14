"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { Reveal } from "@/components/reveal";
import { site } from "@/content/films";

export function AboutFilm() {
  const measureRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);

  /* the portrait pops upright as it enters the viewport */
  useEffect(() => {
    const measure = measureRef.current;
    const frame = frameRef.current;
    if (!measure || !frame) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      frame.style.setProperty("--s", "1");
      frame.style.setProperty("--r", "0deg");
      frame.style.setProperty("--o", "1");
      return;
    }

    let raf = 0;

    const update = () => {
      raf = 0;
      const rect = measure.getBoundingClientRect();
      const centre = rect.top + rect.height / 2;
      const k = Math.max(
        0,
        Math.min(1, (window.innerHeight - centre) / (window.innerHeight * 0.45) + 0.1),
      );

      // slight overshoot so the frame feels like it settles into place
      const c = 1.70158;
      const pop = 1 + (c + 1) * Math.pow(k - 1, 3) + c * Math.pow(k - 1, 2);

      frame.style.setProperty("--s", String(0.82 + 0.18 * pop));
      frame.style.setProperty("--r", `${-4 * (1 - k)}deg`);
      frame.style.setProperty("--o", String(0.55 + 0.45 * k));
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

  return (
    <section
      id="about"
      className="mx-auto max-w-[1120px] scroll-mt-28 overflow-x-clip px-5 py-20 sm:px-8 sm:py-28"
    >
      <div className="grid items-center gap-12 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] md:gap-10 lg:gap-16">
        <Reveal>
          <div ref={measureRef} className="relative mx-auto w-full max-w-[340px] md:max-w-[380px]">
            <span
              aria-hidden
              className="pointer-events-none absolute -inset-3 border border-accent/20"
              style={{ transform: "rotate(3deg)" }}
            />
            <div
              ref={frameRef}
              className="portrait-pop relative aspect-[4/5] overflow-hidden border border-line bg-panel"
            >
              {site.about.portrait ? (
                <Image
                  src={site.about.portrait}
                  alt={`${site.brand.name} — portrait`}
                  fill
                  sizes="(max-width: 1024px) 80vw, 380px"
                  className="object-cover"
                  priority
                />
              ) : (
                <div
                  className="absolute inset-0 grid place-items-center"
                  style={{
                    background:
                      "radial-gradient(circle at 50% 32%, #3a1a08, #0e0d0c 72%)",
                  }}
                >
                  <div className="text-center">
                    <span className="block font-display text-[120px] font-black leading-[0.7] text-ink/[0.08]">
                      S
                    </span>
                    <span className="mt-5 block border border-dashed border-line px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.16em] text-dim">
                      Portrait · 4:5
                    </span>
                  </div>
                </div>
              )}

              <span
                aria-hidden
                className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent"
              />
              <span className="absolute bottom-3 left-3 bg-bg/75 px-2 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-ink backdrop-blur-sm">
                {site.brand.name}
              </span>
            </div>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <h2
              className="font-display font-black uppercase leading-[0.9] tracking-[-0.01em] text-ink"
              style={{ fontSize: "clamp(40px, 5.4vw, 68px)" }}
            >
              {site.about.heading}
            </h2>
          </Reveal>

          <Reveal delay={120}>
            <p className="mt-6 max-w-[56ch] text-[16px] leading-[1.75] text-[#d8d2ca] sm:text-[17px]">
              {site.about.paragraphs[0]}
            </p>
          </Reveal>

          <div className="mt-4 space-y-3">
            {site.about.paragraphs.slice(1).map((paragraph, i) => (
              <Reveal key={paragraph.slice(0, 24)} delay={160 + i * 60}>
                <p className="max-w-[56ch] text-[13.5px] leading-[1.75] text-muted">
                  {paragraph}
                </p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={260}>
            <dl className="mt-9 grid gap-px border-t border-line sm:grid-cols-2">
              {site.about.facts.map((fact) => (
                <div key={fact.label} className="border-b border-line py-3 sm:pr-6">
                  <dt className="font-mono text-[9px] uppercase tracking-[0.16em] text-dim">
                    {fact.label}
                  </dt>
                  <dd className="mt-1 text-[12.5px] text-[#d0cac2]">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
