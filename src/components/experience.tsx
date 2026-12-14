import Link from "next/link";
import type { Route } from "next";
import { Reveal } from "@/components/reveal";
import { SectionHead, Tag } from "@/components/ui";
import { site } from "@/content/site";

export function Experience() {
  return (
    <section
      id="experience"
      className="mx-auto max-w-[1180px] scroll-mt-24 px-5 py-20 sm:px-8 sm:py-24"
    >
      <Reveal>
        <SectionHead title="Experience" meta="Research · engineering" />
      </Reveal>

      <div className="border-t border-line">
        {site.experience.map((role, i) => (
          <Reveal key={role.slug} delay={i * 70}>
            <Link
              href={`/experience/${role.slug}` as Route}
              data-cursor-label="open"
              className="group grid gap-4 border-b border-line py-8 transition-colors duration-300 hover:bg-white/[0.015] sm:grid-cols-[150px_1fr_auto] sm:gap-8 sm:px-2"
            >
              <div>
                <p className="font-mono text-[10px] uppercase leading-relaxed tracking-[0.1em] text-dim">
                  {role.period}
                </p>
                {role.current ? (
                  <span className="mt-2 inline-flex items-center gap-1.5 font-mono text-[9.5px] uppercase tracking-[0.1em] text-accent">
                    <span className="pulse-dot relative block h-1 w-1 rounded-full bg-accent" />
                    now
                  </span>
                ) : null}
              </div>

              <div>
                <div className="mb-1 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <h3 className="font-display text-[19px] font-medium tracking-[-0.01em] text-ink transition-colors duration-300 group-hover:text-accent">
                    {role.role}
                  </h3>
                  <span className="text-[13px] text-muted">
                    {role.org} · {role.context}
                  </span>
                </div>

                <p className="mt-2 max-w-[62ch] text-[13.5px] leading-relaxed text-[#9c9ca8]">
                  {role.summary}
                </p>

                <ul className="mt-4 space-y-2">
                  {role.points.map((point) => (
                    <li
                      key={point}
                      className="flex gap-3 text-[13px] leading-relaxed text-[#8a8a96]"
                    >
                      <span aria-hidden className="mt-[9px] h-px w-2.5 shrink-0 bg-[#3a3a46]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {role.stack.map((item) => (
                    <Tag key={item}>{item}</Tag>
                  ))}
                </div>
              </div>

              <span
                aria-hidden
                className="hidden self-center font-mono text-[16px] text-dim transition-all duration-300 group-hover:translate-x-1 group-hover:text-accent sm:block"
              >
                →
              </span>
            </Link>
          </Reveal>
        ))}
      </div>

      <Reveal delay={80}>
        <div className="mt-12 border-t border-line pt-8">
          <h3 className="mb-4 font-mono text-[10px] uppercase tracking-[0.14em] text-dim">
            Toolkit
          </h3>
          <div className="grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
            {site.skills.map((group) => (
              <div key={group.group}>
                <p className="mb-2 font-mono text-[9.5px] uppercase tracking-[0.12em] text-[#5e5e6b]">
                  {group.group}
                </p>
                <p className="text-[12.5px] leading-relaxed text-[#a8a8b3]">
                  {group.items.join(" · ")}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      <Reveal delay={100}>
        <div className="mt-12 border-t border-line pt-8">
          <div className="mb-3 flex items-baseline justify-between gap-4">
            <h3 className="font-mono text-[10px] uppercase tracking-[0.14em] text-dim">
              Certifications
            </h3>
            <span className="font-mono text-[9px] uppercase tracking-[0.1em] text-[#3f3f4a]">
              0{site.certifications.length}
            </span>
          </div>
          <ul className="grid gap-x-8 sm:grid-cols-2">
            {site.certifications.map((cert) => (
              <li
                key={cert.name}
                className="flex items-baseline justify-between gap-3 border-b border-line-soft py-[7px] text-[12px]"
              >
                <span className="text-[#b4b4be]">{cert.name}</span>
                <span className="shrink-0 font-mono text-[9px] uppercase tracking-[0.06em] text-dim">
                  {cert.issuer}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>

      <Reveal delay={110}>
        <div className="mt-10 border-t border-line pt-8">
          <h3 className="mb-4 font-mono text-[10px] uppercase tracking-[0.14em] text-dim">
            Education
          </h3>
          <ul className="grid gap-4 sm:grid-cols-3">
            {site.education.map((item) => (
              <li key={item.org} className="text-[12.5px] leading-snug">
                <span className="block text-ink">{item.org}</span>
                <span className="mt-1 block text-[11.5px] leading-snug text-muted">
                  {item.detail}
                </span>
                <span className="mt-1 block font-mono text-[9.5px] text-dim">
                  {item.period}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}
