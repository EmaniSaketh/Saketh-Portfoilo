import Link from "next/link";
import type { Route } from "next";
import { ProjectCard } from "@/components/project-card";
import { Reveal } from "@/components/reveal";
import { SectionHead } from "@/components/ui";
import { site } from "@/content/site";

export function Work() {
  return (
    <section id="work" className="mx-auto max-w-[1180px] scroll-mt-24 px-5 py-20 sm:px-8 sm:py-24">
      <Reveal>
        <SectionHead
          title="My Projects"
          meta={`0${site.projects.length} projects`}
        />
      </Reveal>

      <Reveal>
        <p className="mb-10 max-w-[56ch] text-[13.5px] leading-relaxed text-[#9c9ca8]">
          Work I can show: speech recognition for code-mixed Telugu–English, a
          two-factor voice vault, and an accent classifier. Each one opens on its
          own page with the approach and the numbers.
        </p>
      </Reveal>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {site.projects.map((project, i) => (
          <Reveal key={project.slug} delay={i * 90}>
            <ProjectCard project={project} index={i} />
          </Reveal>
        ))}
      </div>

      <Reveal delay={120}>
        <Link
          href={"/projects" as Route}
          data-cursor-label="all projects"
          className="group mt-10 flex flex-wrap items-center justify-between gap-4 border border-line bg-panel px-5 py-6 transition-colors duration-300 hover:border-[#34343f] hover:bg-panel-2 sm:px-7"
        >
          <div>
            <p className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-dim">
              Full index
            </p>
            <p className="mt-1.5 font-display text-[20px] font-medium tracking-tight text-ink">
              View more projects
            </p>
          </div>
          <span
            aria-hidden
            className="font-mono text-[16px] text-dim transition-all duration-300 group-hover:translate-x-1.5 group-hover:text-accent"
          >
            →
          </span>
        </Link>
      </Reveal>
    </section>
  );
}
