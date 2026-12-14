import { Magnetic } from "@/components/magnetic";
import { Reveal } from "@/components/reveal";
import { site } from "@/content/site";

const links = [
  { label: "Email", value: site.email, href: `mailto:${site.email}` },
  { label: "GitHub", value: "github.com/EmaniSaketh", href: site.links.github },
  { label: "LinkedIn", value: "linkedin.com/in/saketh-emani", href: site.links.linkedin },
];

export function Contact() {
  return (
    <section id="contact" className="relative scroll-mt-24 overflow-hidden border-t border-line">
      <div
        className="pointer-events-none absolute inset-0 [background:radial-gradient(820px_420px_at_78%_118%,rgba(194,245,66,0.11),transparent_70%),radial-gradient(560px_320px_at_8%_-12%,rgba(120,140,255,0.05),transparent_70%)]"
        aria-hidden
      />

      <div className="relative mx-auto max-w-[1180px] px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
        <Reveal>
          <div className="relative border border-[#26262f] bg-[linear-gradient(155deg,#121216_0%,#0d0d11_55%,#0f1108_100%)] p-6 shadow-[0_60px_160px_-80px_rgba(194,245,66,0.55)] sm:p-10 lg:p-12">
            <span
              aria-hidden
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(194,245,66,0.65),transparent)]"
            />
            <span
              aria-hidden
              className="pointer-events-none absolute left-0 top-0 h-6 w-6 border-l border-t border-accent/40"
            />
            <span
              aria-hidden
              className="pointer-events-none absolute bottom-0 right-0 h-6 w-6 border-b border-r border-accent/40"
            />

            <div className="flex flex-wrap items-start justify-between gap-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-dim">
                Contact
              </p>
              <span className="inline-flex items-center gap-2 border border-accent/25 bg-accent/[0.06] px-3 py-1.5 font-mono text-[9.5px] uppercase tracking-[0.12em] text-accent">
                <span className="pulse-dot relative block h-1 w-1 rounded-full bg-accent" />
                {site.availability}
              </span>
            </div>

            <h2
              className="mt-7 max-w-[17ch] font-display font-medium leading-[1.02] tracking-[-0.035em]"
              style={{ fontSize: "clamp(32px, 4.7vw, 58px)" }}
            >
              Building speech systems that
              <span className="text-accent"> understand people.</span>
            </h2>

            <p className="mt-5 max-w-[48ch] text-[14px] leading-relaxed text-muted">
              Open to ML/AI internships, research collaborations and interesting speech
              problems. The fastest way to reach me is email.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <Magnetic>
                <a
                  href={`mailto:${site.email}`}
                  data-cursor-label="email"
                  className="inline-flex items-center gap-2.5 bg-accent px-5 py-3.5 font-mono text-[11px] uppercase tracking-[0.1em] text-bg shadow-[0_14px_44px_-16px_rgba(194,245,66,0.75)] transition-colors hover:bg-[#d4ff6b]"
                >
                  {site.email}
                  <span aria-hidden>↗</span>
                </a>
              </Magnetic>
              <Magnetic strength={0.14}>
                <a
                  href={site.cvUrl}
                  download
                  data-cursor-label="download"
                  className="inline-flex items-center gap-2.5 border border-line bg-bg/40 px-5 py-3.5 font-mono text-[11px] uppercase tracking-[0.1em] text-ink transition-colors hover:border-[#3a3a46] hover:bg-panel-2"
                >
                  Download CV
                </a>
              </Magnetic>
            </div>

            <dl className="mt-10 grid gap-px border-t border-line sm:grid-cols-3">
              {links.map((link) => (
                <div
                  key={link.label}
                  className="border-b border-line py-4 sm:border-b-0 sm:pr-6"
                >
                  <dt className="mb-2 font-mono text-[9.5px] uppercase tracking-[0.13em] text-dim">
                    {link.label}
                  </dt>
                  <dd>
                    <a
                      href={link.href}
                      target={link.href.startsWith("mailto") ? undefined : "_blank"}
                      rel="noreferrer noopener"
                      className="link-line break-words text-[12.5px] text-[#b4b4be] transition-colors hover:text-ink"
                    >
                      {link.value}
                    </a>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>

        <footer className="mt-12 border-t border-line pt-6">
          <p className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-[#3f3f4a]">
            {site.name}
          </p>
        </footer>
      </div>
    </section>
  );
}
