import { Reveal } from "@/components/reveal";
import { Frame, SectionHead } from "@/components/ui";
import { site } from "@/content/site";

export function About() {
  const [lead, ...rest] = site.about.paragraphs;

  return (
    <section
      id="about"
      className="mx-auto max-w-[1180px] scroll-mt-24 px-5 py-20 sm:px-8 sm:py-24"
    >
      <Reveal>
        <SectionHead title="About" meta="Hyderabad · class of 2027" />
      </Reveal>

      <div className="grid gap-10 lg:grid-cols-[240px_1fr] lg:gap-16">
        <Reveal>
          <div className="max-w-[240px]">
            <Frame
              src={site.about.portrait}
              alt={`${site.name} portrait`}
              label="portrait — 4:5"
              aspect="4 / 5"
              caption={site.name}
            />
          </div>
        </Reveal>

        <div>
          <Reveal delay={60}>
            <p className="max-w-[62ch] text-[16px] leading-[1.75] text-[#c9c9d2] sm:text-[17px]">
              {lead}
            </p>
          </Reveal>

          <div className="mt-5 space-y-4">
            {rest.map((paragraph, i) => (
              <Reveal key={paragraph.slice(0, 24)} delay={100 + i * 50}>
                <p className="max-w-[62ch] text-[14px] leading-[1.75] text-[#8f8f9c]">
                  {paragraph}
                </p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={220}>
            <dl className="mt-9 grid gap-px border-t border-line sm:grid-cols-2">
              {site.about.facts.map((fact) => (
                <div key={fact.label} className="border-b border-line py-3 sm:pr-6">
                  <dt className="font-mono text-[9px] uppercase tracking-[0.13em] text-dim">
                    {fact.label}
                  </dt>
                  <dd className="mt-1 text-[12.5px] text-[#c4c4ce]">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
