"use client";

import Link from "next/link";
import { useRef } from "react";
import type { Route } from "next";
import { Tag } from "@/components/ui";
import type { Project } from "@/content/site";

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  const ref = useRef<HTMLAnchorElement>(null);

  const onMove = (event: React.PointerEvent<HTMLAnchorElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    el.style.setProperty("--my", `${event.clientY - rect.top}px`);
  };

  return (
    <Link
      ref={ref}
      href={`/work/${project.slug}` as Route}
      onPointerMove={onMove}
      data-cursor-label="view"
      className="spotlight group relative flex h-full flex-col overflow-hidden border border-line bg-panel transition-colors duration-300 hover:border-[#34343f]"
    >
      <span
        aria-hidden
        className="glow-pulse pointer-events-none absolute inset-x-0 top-0 z-10 h-px bg-[linear-gradient(90deg,transparent,rgba(194,245,66,0.55),transparent)]"
      />
      <span
        aria-hidden
        className="glow-pulse pointer-events-none absolute inset-0 z-10 [background:radial-gradient(360px_160px_at_100%_100%,rgba(194,245,66,0.08),transparent_72%)]"
      />
      <div className="media-slot relative aspect-[16/10] overflow-hidden border-b border-line">
        <span className="absolute left-3 top-2.5 font-mono text-[10px] text-[#4e4e5c]">
          0{index + 1}
        </span>
        <div className="absolute inset-0 grid place-items-center">
          <span className="border border-dashed border-[#2c2c36] bg-bg/60 px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.15em] text-[#4e4e5c] transition-colors duration-300 group-hover:border-accent/40 group-hover:text-[#7c7c89]">
            {project.media[0]?.label ?? "visual"}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-2.5 p-4 sm:p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-[16.5px] font-medium leading-tight tracking-[-0.01em] text-ink">
            {project.title}
          </h3>
          <span
            aria-hidden
            className="mt-0.5 font-mono text-[13px] text-dim transition-all duration-300 group-hover:translate-x-1 group-hover:text-accent"
          >
            ↗
          </span>
        </div>

        <p className="text-[12.5px] leading-[1.55] text-[#8a8a96]">{project.tagline}</p>

        <div className="mt-auto flex flex-wrap gap-1.5 pt-3">
          {project.stack.slice(0, 3).map((item) => (
            <Tag key={item}>{item}</Tag>
          ))}
        </div>
      </div>
    </Link>
  );
}
