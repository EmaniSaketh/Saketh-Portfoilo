import type { Metadata } from "next";
import Link from "next/link";
import type { Route } from "next";
import { Nav } from "@/components/nav";
import { Reveal } from "@/components/reveal";
import { Tag } from "@/components/ui";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Every project — code-mixed speech recognition, an offline voice-passphrase vault and accent classification.",
};

export default function ProjectsPage() {
  return (
    <>
      <Nav />
      <main id="main" className="flex-1">
        <header className="relative overflow-hidden border-b border-line">
          <div className="pointer-events-none absolute inset-0 hero-glow" aria-hidden />
          <div className="relative mx-auto max-w-[1180px] px-5 pb-12 pt-28 sm:px-8 lg:pt-32">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-dim">
              Index · 0{site.projects.length}
            </p>
            <h1
              className="mt-4 font-display font-medium leading-[1.0] tracking-[-0.035em]"
              style={{ fontSize: "clamp(40px, 6vw, 72px)" }}
            >
              My Projects<span className="text-accent">.</span>
            </h1>
            <p className="mt-5 max-w-[56ch] text-[15px] leading-relaxed text-[#a8a8b3]">
              Everything I&apos;ve built and can talk about. The research code stays with
              the lab; the rest links out. Each row opens the full write-up — problem,
              approach and measured results.
            </p>
          </div>
        </header>

        <div className="mx-auto max-w-[1180px] px-5 py-14 sm:px-8 sm:py-16">
          <div className="border-t border-line">
            {site.projects.map((project, i) => (
              <Reveal key={project.slug} delay={i * 70}>
                <Link
                  href={`/work/${project.slug}` as Route}
                  data-cursor-label="open"
                  className="group grid gap-4 border-b border-line py-8 transition-colors duration-300 hover:bg-white/[0.015] sm:grid-cols-[56px_1fr_180px] sm:gap-8 sm:px-2"
                >
                  <span className="font-mono text-[11px] text-dim">0{i + 1}</span>

                  <div>
                    <h2 className="font-display text-[22px] font-medium leading-tight tracking-[-0.015em] text-ink transition-colors duration-300 group-hover:text-accent sm:text-[24px]">
                      {project.title}
                    </h2>
                    <p className="mt-1.5 max-w-[52ch] text-[13px] leading-relaxed text-[#8a8a96]">
                      {project.tagline}
                    </p>
                    <div className="mt-3.5 flex flex-wrap gap-1.5">
                      {project.stack.slice(0, 4).map((item) => (
                        <Tag key={item}>{item}</Tag>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-start justify-between gap-6 sm:flex-col sm:items-end">
                    <p className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-dim">
                      {project.year}
                    </p>
                    <p className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-dim">
                      {project.context}
                    </p>
                    <span
                      aria-hidden
                      className="font-mono text-[15px] text-dim transition-all duration-300 group-hover:translate-x-1 group-hover:text-accent"
                    >
                      ↗
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
              <Link
                href={"/#work" as Route}
                className="link-line font-mono text-[10px] uppercase tracking-[0.13em] text-muted hover:text-ink"
              >
                ← Back to featured projects
              </Link>
              <a
                href={site.links.github}
                target="_blank"
                rel="noreferrer noopener"
                className="link-line font-mono text-[10px] uppercase tracking-[0.13em] text-muted hover:text-ink"
              >
                More on GitHub ↗
              </a>
            </div>
          </Reveal>
        </div>
      </main>
    </>
  );
}
