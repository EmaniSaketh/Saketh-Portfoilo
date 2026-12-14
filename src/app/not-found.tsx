import Link from "next/link";
import { site } from "@/content/films";

export default function NotFound() {
  return (
    <main
      id="main"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 text-center"
    >
      <div className="pointer-events-none absolute inset-0 ember-glow" aria-hidden />
      <div
        className="pointer-events-none absolute inset-0 hairline-grid opacity-40 [mask-image:radial-gradient(60%_60%_at_50%_40%,black,transparent)]"
        aria-hidden
      />

      <p className="relative font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
        404 — Scene missing
      </p>
      <h1
        className="relative mt-5 font-display font-black uppercase leading-[0.88] tracking-[-0.01em]"
        style={{ fontSize: "clamp(40px, 7vw, 84px)" }}
      >
        This cut didn&apos;t
        <br />
        render.
      </h1>
      <p className="relative mt-5 max-w-[42ch] text-[13.5px] leading-relaxed text-muted">
        The URL you followed doesn&apos;t exist. The work does, though.
      </p>

      <Link
        href="/"
        className="relative mt-9 inline-flex items-center gap-2.5 bg-accent px-5 py-3.5 font-mono text-[11px] uppercase tracking-[0.1em] text-ink-on-accent transition-colors hover:bg-accent-soft"
      >
        Back to {site.brand.name}
        <span aria-hidden>→</span>
      </Link>
    </main>
  );
}
