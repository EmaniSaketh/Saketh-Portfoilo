import type { Metadata } from "next";
import Link from "next/link";
import type { Route } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Frame, Tag } from "@/components/ui";
import { Nav } from "@/components/nav";
import { Reveal } from "@/components/reveal";
import { VoiceVaultFlow } from "@/components/voicevault-flow";
import { FlowchartTabs } from "@/components/flowchart-tabs";
import { site, projectBySlug, nextProject } from "@/content/site";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return site.projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const project = projectBySlug(slug);
  if (!project) return { title: "Project not found" };

  return {
    title: project.short,
    description: project.summary,
    openGraph: {
      title: `${project.title} — ${site.name}`,
      description: project.summary,
    },
  };
}

/**
 * `params` is URL data, so it has to be read inside a Suspense boundary —
 * otherwise the whole route gets pinned to one URL and navigations can't
 * be prefetched. The shell (nav) stays instant; this detail streams in.
 */
export default function ProjectPage({ params }: Params) {
  return (
    <>
      <Nav />
      <main id="main" className="flex-1">
        <Suspense fallback={<ProjectSkeleton />}>
          <ProjectDetail params={params} />
        </Suspense>
      </main>
    </>
  );
}

async function ProjectDetail({ params }: Params) {
  const { slug } = await params;
  const project = projectBySlug(slug);
  if (!project) notFound();

  const next = nextProject(project.slug);
  const index = site.projects.findIndex((p) => p.slug === project.slug);

  return (
    <article>
      <header className="relative overflow-hidden border-b border-line">
        <div className="pointer-events-none absolute inset-0 hero-glow" aria-hidden />
        <div className="relative mx-auto max-w-[1180px] px-5 pb-14 pt-28 sm:px-8 lg:pt-32">
          <Link
            href="/#work"
            data-cursor-label="back"
            className="link-line inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.13em] text-muted hover:text-ink"
          >
            ← All work
          </Link>

          <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[10px] uppercase tracking-[0.12em] text-dim">
            <span className="text-accent">0{index + 1}</span>
            <span>{project.context}</span>
            <span aria-hidden className="hidden sm:inline">·</span>
            <span>{project.year}</span>
            <span aria-hidden className="hidden sm:inline">·</span>
            <span>{project.role}</span>
          </div>

          <h1
            className="mt-4 max-w-[20ch] font-display font-medium leading-[1.0] tracking-[-0.035em]"
            style={{ fontSize: "clamp(34px, 5vw, 62px)" }}
          >
            {project.title}
          </h1>

          <p className="mt-5 max-w-[56ch] text-[15px] leading-relaxed text-[#a8a8b3]">
            {project.tagline}
          </p>

          {project.metrics.length > 0 ? (
            <dl className="mt-10 grid gap-px border-t border-line sm:grid-cols-2 lg:grid-cols-4">
              {project.metrics.map((metric) => (
                <div key={metric.label} className="border-b border-line py-4 sm:pr-6">
                  <dt className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-dim">
                    {metric.label}
                  </dt>
                  <dd className="mt-1 font-display text-[24px] tracking-tight text-ink">
                    {metric.value}
                    {metric.sample ? (
                      <sup
                        title="Placeholder figure — replace with your real number"
                        className="ml-1 font-mono text-[10px] text-dim"
                      >
                        *
                      </sup>
                    ) : null}
                  </dd>
                </div>
              ))}
            </dl>
          ) : null}
        </div>
      </header>

      <div className="mx-auto max-w-[1180px] px-5 py-16 sm:px-8 sm:py-20">
        <div className="grid gap-14 lg:grid-cols-[1fr_300px] lg:gap-20">
          <div>
            <Reveal>
              <p className="text-[16px] leading-relaxed text-[#c4c4ce]">{project.summary}</p>
            </Reveal>

            {project.slug === "voicevault" ? (
              <Reveal>
                <VoiceVaultFlow />
              </Reveal>
            ) : null}

            {project.sections.map((section, i) => (
              <Reveal key={section.heading} delay={i * 60}>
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
                          <span
                            aria-hidden
                            className="mt-[9px] h-px w-2.5 shrink-0 bg-[#3a3a46]"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </section>
              </Reveal>
            ))}

            {project.slug === "asr-code-mixed" ? (
              <Reveal>
                <div className="mt-16">
                  <FlowchartTabs />
                </div>
              </Reveal>
            ) : null}

            <div className="mt-16">
              <h2 className="mb-5 border-b border-line pb-3 font-mono text-[10px] uppercase tracking-[0.14em] text-dim">
                Visuals
              </h2>
              <div className="grid gap-6 sm:grid-cols-2">
                {project.media.map((slot, i) => (
                  <Reveal key={slot.label} delay={i * 70}>
                    <Frame label={slot.label} caption={slot.caption} aspect={slot.aspect} />
                  </Reveal>
                ))}
              </div>
            </div>
          </div>

          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="border border-line bg-panel">
              <div className="border-b border-line px-4 py-2.5">
                <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-dim">
                  stack
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5 px-4 py-4">
                {project.stack.map((item) => (
                  <Tag key={item}>{item}</Tag>
                ))}
              </div>

              <div className="border-t border-line px-4 py-4">
                <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-dim">role</p>
                <p className="mt-1 text-[12.5px] text-[#c4c4ce]">{project.role}</p>
                <p className="mt-0.5 text-[12px] text-muted">{project.context}</p>
              </div>

              {project.links.length > 0 ? (
                <div className="border-t border-line px-4 py-4">
                  {project.links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="link-line block text-[12px] text-accent"
                    >
                      {link.label} ↗
                      {link.note ? (
                        <span className="mt-1 block text-[10.5px] text-dim">{link.note}</span>
                      ) : null}
                    </a>
                  ))}
                </div>
              ) : null}
            </div>
          </aside>
        </div>
      </div>

      <Link
        href={`/work/${next.slug}` as Route}
        data-cursor-label="next"
        className="group relative block overflow-hidden border-t border-line bg-[linear-gradient(155deg,#101015_0%,#0b0b0e_55%,#0e1107_100%)] transition-colors"
      >
        <span
          aria-hidden
          className="glow-pulse pointer-events-none absolute inset-0 [background:radial-gradient(680px_220px_at_88%_135%,rgba(194,245,66,0.17),transparent_72%)]"
        />
        <span
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(194,245,66,0.6),transparent)]"
        />
        <span
          aria-hidden
          className="pointer-events-none absolute left-0 top-0 h-5 w-5 border-l border-t border-accent/30"
        />
        <div className="relative mx-auto flex max-w-[1180px] flex-wrap items-center justify-between gap-5 px-5 py-11 sm:px-8 sm:py-12">
          <div>
            <p className="flex items-center gap-2 font-mono text-[9.5px] uppercase tracking-[0.14em] text-dim">
              <span className="pulse-dot relative block h-1 w-1 rounded-full bg-accent" />
              Next project
            </p>
            <p className="mt-3 max-w-[26ch] font-display text-[24px] font-medium leading-tight tracking-[-0.02em] text-ink transition-colors duration-300 group-hover:text-accent sm:text-[27px]">
              {next.title}
            </p>
            <p className="mt-2 font-mono text-[9.5px] uppercase tracking-[0.12em] text-dim">
              {next.context} · {next.year}
            </p>
          </div>
          <span
            aria-hidden
            className="grid h-11 w-11 shrink-0 place-items-center border border-line font-mono text-[15px] text-dim transition-all duration-300 group-hover:border-accent/50 group-hover:bg-accent/[0.08] group-hover:text-accent"
          >
            →
          </span>
        </div>
      </Link>
    </article>
  );
}

function ProjectSkeleton() {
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
