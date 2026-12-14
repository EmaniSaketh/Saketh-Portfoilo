import { Reveal } from "@/components/reveal";
import { site } from "@/content/films";

export function ContactFilm() {
  const instagram = site.socials.find((social) => social.label === "Instagram");

  return (
    <section id="contact" className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 ember-glow opacity-70" aria-hidden />
      <div className="pointer-events-none absolute inset-0 vignette opacity-60" aria-hidden />

      <div className="relative mx-auto max-w-[1120px] scroll-mt-28 px-5 pb-10 pt-20 sm:px-8 sm:pt-28">
        <Reveal>
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
            Contact
          </p>
          <h2
            className="mt-4 max-w-[16ch] font-display font-black uppercase leading-[0.86] tracking-[-0.01em] text-ink"
            style={{ fontSize: "clamp(52px, 9vw, 118px)" }}
          >
            Let&apos;s make it<span className="text-accent">.</span>
          </h2>
          <p className="mt-6 max-w-[48ch] text-[15px] leading-relaxed text-muted sm:text-[16px]">
            Tell me what you&apos;re making and who it&apos;s for. Build a
            quick brief, or reach me directly — I reply within a day.
          </p>
        </Reveal>

        <Reveal delay={80}>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${site.email}`}
              data-cursor-label="email"
              className="inline-flex items-center gap-2.5 bg-accent px-5 py-3.5 font-mono text-[10.5px] uppercase tracking-[0.12em] text-ink-on-accent transition-colors hover:bg-accent-soft"
            >
              {site.email}
              <span aria-hidden>↗</span>
            </a>
            {instagram ? (
              <a
                href={instagram.href}
                target="_blank"
                rel="noreferrer noopener"
                data-cursor-label="instagram"
                className="inline-flex items-center gap-2.5 border border-line px-5 py-3.5 font-mono text-[10.5px] uppercase tracking-[0.12em] text-ink transition-colors hover:border-accent hover:text-accent"
              >
                Instagram
                <span aria-hidden>↗</span>
              </a>
            ) : null}
          </div>
        </Reveal>

        <div className="mt-14 grid gap-px border-t border-line sm:grid-cols-2 lg:grid-cols-4">
          {site.socials.map((social, index) => (
            <Reveal key={social.label} delay={index * 50}>
              <a
                href={social.href}
                target={social.href.startsWith("mailto") ? undefined : "_blank"}
                rel="noreferrer noopener"
                className="group flex h-full flex-col justify-between gap-6 border-b border-line py-5 transition-colors sm:pr-6"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-dim">
                    {social.label}
                  </span>
                  <span
                    aria-hidden
                    className="font-mono text-[13px] text-dim transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                  >
                    ↗
                  </span>
                </div>
                <span className="break-words text-[13px] text-[#d8d2ca] transition-colors group-hover:text-ink">
                  {social.handle}
                </span>
              </a>
            </Reveal>
          ))}
        </div>

        <footer className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
          <p className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-dim">
            © 2026 {site.brand.name} · {site.location}
          </p>
          <a
            href="#home"
            className="link-line font-mono text-[9.5px] uppercase tracking-[0.14em] text-muted transition-colors hover:text-ink"
          >
            Back to top ↑
          </a>
        </footer>

        <p
          aria-hidden
          className="pointer-events-none mt-10 select-none whitespace-nowrap text-center font-display text-[clamp(36px,11.5vw,180px)] font-black uppercase leading-[0.78] tracking-[-0.01em] text-ink/[0.045]"
        >
          {site.brand.first}
          <span className="text-accent/10">{site.brand.second}</span>
        </p>
      </div>
    </section>
  );
}
