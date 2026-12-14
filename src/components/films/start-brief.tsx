import Link from "next/link";
import type { Route } from "next";
import { Reveal } from "@/components/reveal";

const NEEDS = [
  {
    question: "Need video editing?",
    detail: "Reels · YouTube · Ads · Event films",
  },
  {
    question: "Need video shoots?",
    detail: "Events · Interviews · Brand films",
  },
  {
    question: "Need something else?",
    detail: "Writing · Design · Thumbnails · Long & short form",
  },
] as const;

const STEPS = ["Pick a service", "Add the details", "Send the brief"] as const;

export function StartBrief() {
  return (
    <section
      id="pricing"
      className="relative overflow-hidden border-y border-line bg-bg-2"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 ember-glow glow-pulse opacity-60"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 vignette opacity-40"
      />

      <div className="relative mx-auto max-w-[1120px] scroll-mt-28 px-5 py-20 sm:px-8 sm:py-28">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
              Start a project
            </p>
            <p className="max-w-[30ch] text-[12.5px] leading-relaxed text-muted">
              Two steps, one brief. You keep a copy of everything you send.
            </p>
          </div>

          <ul className="mt-8 border-t border-line">
            {NEEDS.map((need) => (
              <li key={need.question} className="border-b border-line">
                <div className="group flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 py-5 transition-transform duration-300 sm:py-7 sm:group-hover:translate-x-1.5">
                  <span className="font-display text-[clamp(30px,5.6vw,62px)] font-black uppercase leading-[0.94] tracking-[-0.005em] text-ink">
                    {need.question.replace("?", "")}
                    <span className="text-accent transition-colors duration-300">
                      ?
                    </span>
                  </span>
                  <span className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-dim">
                    {need.detail}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={120}>
          <div className="mt-14 text-center">
            <h2 className="mx-auto max-w-[18ch] font-display text-[clamp(46px,8.4vw,104px)] font-black uppercase leading-[0.84] tracking-[-0.01em] text-ink">
              One stop for
              <span className="block text-accent">all your problems.</span>
            </h2>
            <p className="mx-auto mt-6 max-w-[46ch] text-[14px] leading-relaxed text-muted">
              Choose the service, tell me the scope and when you need it. The
              brief writes itself — I come back with a real quote.
            </p>

            <div className="mt-12 flex flex-col items-center">
              <Link
                href={"/brief" as Route}
                aria-label="Start my project brief"
                className="brief-orb group relative grid h-[184px] w-[184px] place-items-center rounded-full sm:h-[212px] sm:w-[212px]"
              >
                <span aria-hidden className="brief-orb-glow absolute -inset-6" />
                <span
                  aria-hidden
                  className="brief-orb-spin absolute inset-0 rounded-full border border-dashed border-accent/50"
                />
                <span aria-hidden className="brief-orb-arc absolute inset-0" />
                <span className="relative z-10 grid h-[142px] w-[142px] place-items-center rounded-full bg-[radial-gradient(circle_at_32%_24%,#ffa169,#ff6a1f_58%,#ef5a12)] text-ink-on-accent shadow-[0_24px_70px_-24px_rgba(255,106,31,0.9),inset_0_1px_0_rgba(255,255,255,0.35)] ring-1 ring-black/25 transition-transform duration-500 group-hover:scale-[1.04] sm:h-[166px] sm:w-[166px]">
                  <span className="font-mono text-[9px] uppercase tracking-[0.2em] opacity-75">
                    Start
                  </span>
                  <span className="mt-0.5 font-display text-[30px] font-black uppercase leading-none tracking-wide sm:text-[34px]">
                    my brief
                  </span>
                  <svg
                    viewBox="0 0 16 16"
                    aria-hidden
                    className="mt-2.5 h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  >
                    <path
                      d="M4 12 12 4M6 4h6v6"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="square"
                    />
                  </svg>
                </span>
              </Link>
              <p className="mt-7 font-mono text-[9.5px] uppercase tracking-[0.16em] text-dim">
                Takes about a minute
              </p>
            </div>

            <div className="mt-12 flex flex-wrap items-center justify-center gap-x-3 gap-y-2">
              {STEPS.map((step, index) => (
                <span key={step} className="flex items-center gap-3">
                  {index > 0 ? (
                    <span aria-hidden className="hidden text-[10px] text-dim sm:inline">
                      +
                    </span>
                  ) : null}
                  <span className="border border-line px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.12em] text-muted">
                    {step}
                  </span>
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
