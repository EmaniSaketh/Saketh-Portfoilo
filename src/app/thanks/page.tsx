import type { Metadata } from "next";
import Link from "next/link";
import { FilmHeader } from "@/components/films/header";
import { site } from "@/content/films";

export const metadata: Metadata = {
  title: "Thank you",
  description:
    "Your brief is on its way to SakethFilms — Saketh will read it and reach out soon.",
  robots: { index: false, follow: true },
};

export default function ThanksPage() {
  return (
    <>
      <FilmHeader basePath="/" />

      <main id="main" className="flex-1">
        <section className="relative overflow-hidden border-b border-line bg-bg">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 ember-glow opacity-70"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 hairline-grid opacity-30 [mask-image:radial-gradient(75%_60%_at_50%_0%,black,transparent)]"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 vignette"
          />

          <div className="relative mx-auto flex min-h-[min(720px,calc(100svh-150px))] max-w-[1120px] flex-col justify-center px-5 py-20 sm:px-8 sm:py-24">
            <p className="rise inline-flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
              <span className="pulse-dot relative block h-1.5 w-1.5 rounded-full bg-accent" />
              Brief received
            </p>

            <h1
              className="rise mt-6 font-display font-black uppercase leading-[0.84] tracking-[-0.01em]"
              style={{ animationDelay: "120ms", fontSize: "clamp(58px, 11.5vw, 152px)" }}
            >
              <span className="block text-ink">Thank</span>
              <span className="block text-accent">you.</span>
            </h1>

            <p
              className="rise mt-8 max-w-[52ch] text-[15px] leading-relaxed text-[#d8d2ca] sm:text-[17px]"
              style={{ animationDelay: "200ms" }}
            >
              Your brief has been sent — nothing else for you to do. Saketh will go
              through it and reach out soon, usually within a day.
            </p>

            <p
              className="rise mt-3 max-w-[52ch] text-[13.5px] leading-relaxed text-muted"
              style={{ animationDelay: "240ms" }}
            >
              In a hurry? Message directly on{" "}
              <a
                href={`https://wa.me/${site.phone.replace(/\D/g, "")}`}
                target="_blank"
                rel="noreferrer noopener"
                className="link-line text-ink transition-colors hover:text-accent"
              >
                WhatsApp
              </a>{" "}
              or{" "}
              <a
                href={`mailto:${site.email}`}
                className="link-line text-ink transition-colors hover:text-accent"
              >
                {site.email}
              </a>
              .
            </p>

            <div
              className="rise mt-10 flex flex-wrap items-center gap-3"
              style={{ animationDelay: "300ms" }}
            >
              <Link
                href="/"
                className="group inline-flex items-center gap-3 bg-accent px-6 py-4 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-on-accent transition-colors hover:bg-accent-soft"
              >
                Check more works
                <span
                  aria-hidden
                  className="transition-transform duration-300 group-hover:translate-x-0.5"
                >
                  →
                </span>
              </Link>
              <Link
                href="/brief"
                className="inline-flex items-center gap-3 border border-line px-6 py-4 font-mono text-[11px] uppercase tracking-[0.12em] text-ink transition-colors hover:border-accent hover:text-accent"
              >
                Send another brief
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-[1120px] flex-wrap items-center justify-end gap-4 px-5 py-8 sm:px-8">
          <div className="flex items-center gap-6">
            <a
              href={`mailto:${site.email}`}
              className="link-line font-mono text-[9.5px] uppercase tracking-[0.14em] text-muted transition-colors hover:text-ink"
            >
              Email ↗
            </a>
            <Link
              href="/"
              className="link-line font-mono text-[9.5px] uppercase tracking-[0.14em] text-muted transition-colors hover:text-ink"
            >
              Back to site ↑
            </Link>
          </div>
        </div>
      </footer>
    </>
  );
}
