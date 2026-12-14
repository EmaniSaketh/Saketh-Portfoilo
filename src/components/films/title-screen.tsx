import { site } from "@/content/films";

export function TitleScreen() {
  return (
    <section id="home" className="relative overflow-hidden border-b border-line bg-bg">
      <div className="pointer-events-none absolute inset-0 ember-glow" aria-hidden />
      <div
        className="pointer-events-none absolute inset-0 hairline-grid opacity-40 [mask-image:radial-gradient(80%_65%_at_50%_0%,black,transparent)]"
        aria-hidden
      />
      <div className="pointer-events-none absolute inset-0 vignette" aria-hidden />

      <span
        aria-hidden
        className="pointer-events-none absolute right-6 top-1/2 hidden -translate-y-1/2 rotate-90 font-mono text-[10px] uppercase tracking-[0.55em] text-dim lg:block"
      >
        Event films · Brand films · Reels
      </span>

      <div className="relative mx-auto flex min-h-[min(780px,calc(100svh-76px))] max-w-[1120px] flex-col justify-center px-5 pb-14 pt-20 sm:px-8 sm:pb-20">
        <p
          className="rise inline-flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-muted"
          style={{ animationDelay: "60ms" }}
        >
          <span className="pulse-dot relative block h-1.5 w-1.5 rounded-full bg-accent" />
          {site.hero.eyebrow}
        </p>

        <h1
          className="rise mt-6 font-display font-black uppercase leading-[0.82] tracking-[-0.01em]"
          style={{
            animationDelay: "140ms",
            fontSize: "clamp(60px, 12.5vw, 168px)",
          }}
        >
          <span className="block text-ink">{site.hero.line1}</span>
          <span className="block text-accent">{site.hero.line2}</span>
        </h1>

        <p
          className="rise mt-7 max-w-[54ch] text-[15px] leading-relaxed text-muted sm:text-[17px]"
          style={{ animationDelay: "220ms" }}
        >
          {site.hero.lede}
        </p>

        <div
          className="rise mt-9 flex flex-wrap items-center gap-3"
          style={{ animationDelay: "300ms" }}
        >
          <a
            href="#work"
            data-cursor-label="work"
            className="group inline-flex items-center gap-3 bg-accent px-6 py-4 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-on-accent transition-colors hover:bg-accent-soft"
          >
            See my work
            <span
              aria-hidden
              className="transition-transform duration-300 group-hover:translate-y-0.5"
            >
              ↓
            </span>
          </a>
          <a
            href="#pricing"
            data-cursor-label="quote"
            className="inline-flex items-center gap-3 border border-line px-6 py-4 font-mono text-[11px] uppercase tracking-[0.12em] text-ink transition-colors hover:border-muted hover:bg-white/[0.03]"
          >
            Get a quote
          </a>
        </div>

        <div
          className="rise mt-14 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-line pt-5 font-mono text-[9.5px] uppercase tracking-[0.16em] text-dim sm:mt-20"
          style={{ animationDelay: "380ms" }}
        >
          <span>Scroll to play</span>
          <span aria-hidden className="hidden h-px flex-1 bg-line sm:block" />
        </div>
      </div>
    </section>
  );
}
