import type { Metadata } from "next";
import Link from "next/link";
import type { Route } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Nav } from "@/components/nav";
import { Reveal } from "@/components/reveal";
import { Tag } from "@/components/ui";
import { site, experienceBySlug, projectBySlug } from "@/content/site";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return site.experience.map((role) => ({ slug: role.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const role = experienceBySlug(slug);
  if (!role) return { title: "Experience not found" };

  return {
    title: `${role.role} · ${role.org}`,
    description: role.summary,
  };
}

export default function ExperiencePage({ params }: Params) {
  return (
    <>
      <Nav />
      <main id="main" className="flex-1">
        <Suspense fallback={<ExperienceSkeleton />}>
          <ExperienceDetail params={params} />
        </Suspense>
      </main>
    </>
  );
}

async function ExperienceDetail({ params }: Params) {
  const { slug } = await params;
  const role = experienceBySlug(slug);
  if (!role) notFound();

  const project = role.projectSlug ? projectBySlug(role.projectSlug) : undefined;
  const index = site.experience.findIndex((r) => r.slug === role.slug);

  return (
    <article>
      <header className="relative overflow-hidden border-b border-line">
        <div className="pointer-events-none absolute inset-0 hero-glow" aria-hidden />
        <div className="relative mx-auto max-w-[1180px] px-5 pb-14 pt-28 sm:px-8 lg:pt-32">
          <Link
            href="/#experience"
            data-cursor-label="back"
            className="link-line inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.13em] text-muted hover:text-ink"
          >
            ← All experience
          </Link>

          <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[10px] uppercase tracking-[0.12em] text-dim">
            <span className="text-accent">0{index + 1}</span>
            <span>{role.period}</span>
            <span aria-hidden className="hidden sm:inline">·</span>
            <span>{role.org}</span>
            {role.current ? <span className="text-accent">now</span> : null}
          </div>

          <h1
            className="mt-4 max-w-[22ch] font-display font-medium leading-[1.0] tracking-[-0.035em]"
            style={{ fontSize: "clamp(34px, 5vw, 62px)" }}
          >
            {role.role}
          </h1>

          <p className="mt-5 max-w-[56ch] text-[15px] leading-relaxed text-[#a8a8b3]">
            {role.summary}
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-[1180px] px-5 py-16 sm:px-8 sm:py-20">
        <div className="grid gap-14 lg:grid-cols-[1fr_300px] lg:gap-20">
          <div>
            <Reveal>
              <section>
                <h2 className="mb-4 border-b border-line pb-3 font-display text-[20px] font-medium tracking-[-0.01em] text-ink">
                  What I worked on
                </h2>
                <ul className="space-y-2.5">
                  {role.points.map((point) => (
                    <li
                      key={point}
                      className="flex gap-3 text-[13.5px] leading-relaxed text-[#9c9ca8]"
                    >
                      <span aria-hidden className="mt-[9px] h-px w-2.5 shrink-0 bg-[#3a3a46]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </Reveal>

            {role.detail?.map((section, i) => (
              <Reveal key={section.heading} delay={(i + 1) * 60}>
                <section className="mt-12">
                  <h2 className="mb-4 border-b border-line pb-3 font-display text-[20px] font-medium tracking-[-0.01em] text-ink">
                    {section.heading}
                  </h2>
                  {section.body ? (
                    <p className="max-w-[64ch] text-[13.8px] leading-relaxed text-[#9c9ca8]">
                      {section.body}
                    </p>
                  ) : null}
                  {section.bullets ? (
                    <ul className="space-y-2.5">
                      {section.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex gap-3 text-[13.5px] leading-relaxed text-[#9c9ca8]"
                        >
                          <span aria-hidden className="mt-[9px] h-px w-2.5 shrink-0 bg-[#3a3a46]" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </section>
              </Reveal>
            ))}
          </div>

          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="border border-line bg-panel">
              <div className="border-b border-line px-4 py-2.5">
                <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-dim">
                  stack
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5 px-4 py-4">
                {role.stack.map((item) => (
                  <Tag key={item}>{item}</Tag>
                ))}
              </div>

              <div className="border-t border-line px-4 py-4">
                <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-dim">
                  organisation
                </p>
                <p className="mt-1 text-[12.5px] text-[#c4c4ce]">{role.org}</p>
                <p className="mt-0.5 text-[12px] text-muted">{role.context}</p>
                <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.08em] text-dim">
                  {role.period}
                </p>
              </div>

              {project ? (
                <div className="border-t border-line px-4 py-4">
                  <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-dim">
                    related project
                  </p>
                  <Link
                    href={`/work/${project.slug}` as Route}
                    data-cursor-label="project"
                    className="group mt-2 block border border-line bg-bg px-3.5 py-3 transition-colors duration-300 hover:border-accent/40 hover:bg-panel-2"
                  >
                    <span className="block font-display text-[12.5px] leading-tight text-ink transition-colors group-hover:text-accent">
                      {project.title}
                    </span>
                    <span className="mt-1.5 flex items-center justify-between font-mono text-[9.5px] uppercase tracking-[0.1em] text-dim">
                      <span>View project</span>
                      <span
                        aria-hidden
                        className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:text-accent"
                      >
                        ↗
                      </span>
                    </span>
                  </Link>
                </div>
              ) : null}
            </div>
          </aside>
        </div>
      </div>

      <Link
        href="/#experience"
        data-cursor-label="back"
        className="group block border-t border-line transition-colors hover:bg-white/[0.015]"
      >
        <div className="mx-auto flex max-w-[1180px] flex-wrap items-center justify-between gap-4 px-5 py-10 sm:px-8">
          <div>
            <p className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-dim">
              Back to
            </p>
            <p className="mt-2 font-display text-[22px] font-medium tracking-tight text-ink">
              All experience
            </p>
          </div>
          <span
            aria-hidden
            className="font-mono text-[20px] text-dim transition-all duration-300 group-hover:-translate-x-2 group-hover:text-accent"
          >
            ←
          </span>
        </div>
      </Link>
    </article>
  );
}

function ExperienceSkeleton() {
  return (
    <div className="mx-auto max-w-[1180px] px-5 pb-16 pt-28 sm:px-8" aria-busy>
      <div className="h-3 w-24 bg-panel-2" />
      <div className="mt-8 h-3 w-64 bg-panel-2" />
      <div className="mt-4 h-12 w-full max-w-2xl bg-panel-2" />
      <div className="mt-3 h-12 w-2/3 bg-panel-2" />
      <div className="mt-8 h-4 w-full max-w-xl bg-panel-2" />
      <div className="mt-16 h-40 w-full border border-line bg-panel" />
    </div>
  );
}
