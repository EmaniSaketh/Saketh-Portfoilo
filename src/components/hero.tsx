import { Magnetic } from "@/components/magnetic";
import { site } from "@/content/site";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-line">
      <div className="pointer-events-none absolute inset-0 hero-glow" aria-hidden />
      <div
        className="pointer-events-none absolute inset-0 hairline-grid opacity-60 [mask-image:radial-gradient(70%_60%_at_50%_0%,black,transparent)]"
        aria-hidden
      />

      <div className="relative mx-auto max-w-[1180px] px-5 pb-16 pt-28 sm:px-8 sm:pb-20 lg:pt-36">
        <div className="grid items-start gap-14 lg:grid-cols-[1.35fr_0.8fr] lg:gap-[72px]">
          <div>
            <div
              className="rise mb-8 inline-flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.16em] text-muted"
              style={{ animationDelay: "60ms" }}
            >
              <span className="pulse-dot relative block h-1.5 w-1.5 rounded-full bg-accent" />
              {site.hero.eyebrow}
            </div>

            <h1
              className="rise font-display font-medium leading-[0.96] tracking-[-0.04em] text-ink"
              style={{
                animationDelay: "140ms",
                fontSize: "clamp(46px, 6.6vw, 86px)",
              }}
            >
              {site.hero.name}
              <span className="text-accent">.</span>
            </h1>

            <p
              className="rise mt-5 font-display text-[19px] tracking-[-0.01em] text-[#b9b9c4] sm:text-[22px]"
              style={{ animationDelay: "200ms" }}
            >
              {site.hero.tagline}
            </p>

            <p
              className="rise mt-6 max-w-[54ch] text-[15.5px] font-light leading-relaxed text-[#a0a0ac] sm:text-[16.5px]"
              style={{ animationDelay: "270ms" }}
            >
              {site.hero.lede}
            </p>

            <div
              className="rise mt-9 flex flex-wrap items-center gap-3.5"
              style={{ animationDelay: "340ms" }}
            >
              <Magnetic>
                <a
                  href="#about"
                  data-cursor-label="scroll"
                  className="group inline-flex items-center gap-2.5 bg-accent px-5 py-3.5 font-mono text-[11px] uppercase tracking-[0.1em] text-bg transition-colors hover:bg-[#d4ff6b]"
                >
                  More about me
                  <span className="transition-transform duration-300 group-hover:translate-x-1">
                    ↓
                  </span>
                </a>
              </Magnetic>
              <Magnetic strength={0.14}>
                <a
                  href={site.cvUrl}
                  download
                  data-cursor-label="download"
                  className="inline-flex items-center gap-2.5 border border-line bg-bg px-5 py-3.5 font-mono text-[11px] uppercase tracking-[0.1em] text-ink transition-colors hover:border-[#3a3a46] hover:bg-panel-2"
                >
                  Download CV
                </a>
              </Magnetic>
            </div>
          </div>

          <aside
            className="rise border border-line bg-gradient-to-b from-panel to-[#0e0e11]"
            style={{ animationDelay: "380ms" }}
          >
            <div className="flex items-center justify-between border-b border-line px-4 py-3">
              <span className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-dim">
                spec — 001
              </span>
              <span className="flex gap-[5px]" aria-hidden>
                <i className="block h-1.5 w-1.5 rounded-full bg-accent/80" />
                <i className="block h-1.5 w-1.5 rounded-full bg-[#2a2a33]" />
                <i className="block h-1.5 w-1.5 rounded-full bg-[#2a2a33]" />
              </span>
            </div>

            <dl>
              {site.spec.map((row) => (
                <div
                  key={row.label}
                  className="grid grid-cols-[86px_1fr] gap-3.5 border-b border-line-soft px-4 py-3.5 last:border-b-0"
                >
                  <dt className="pt-0.5 font-mono text-[9px] uppercase tracking-[0.13em] text-dim">
                    {row.label}
                  </dt>
                  <dd className="text-[12.8px] leading-snug text-[#d6d6de]">
                    {row.value}
                    {row.sub ? (
                      <span className="mt-0.5 block text-[11.5px] text-[#6e6e7b]">
                        {row.sub}
                      </span>
                    ) : null}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="flex items-center justify-between border-t border-line bg-[#0c0c0f] px-4 py-3">
              <span className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-dim">
                status
              </span>
              <span className="flex items-center gap-1.5 font-mono text-[10px] tracking-[0.1em] text-accent">
                <span className="pulse-dot relative block h-1 w-1 rounded-full bg-accent" />
                available
              </span>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
