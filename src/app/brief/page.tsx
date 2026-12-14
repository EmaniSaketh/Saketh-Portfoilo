import type { Metadata } from "next";
import Link from "next/link";
import { BriefStudio } from "@/components/films/brief-studio";
import { FilmHeader } from "@/components/films/header";
import { site } from "@/content/films";

export const metadata: Metadata = {
  title: "Start a project",
  description:
    "Build a short project brief for video editing, video shoots, or anything else — writing, reels editing, design, thumbnails and long or short form video. Copy it or email it straight to SakethFilms.",
};

export default function BriefPage() {
  return (
    <>
      <FilmHeader basePath="/" />
      <main id="main" className="flex-1">
        <BriefStudio />
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-[1120px] flex-wrap items-center justify-between gap-4 px-5 py-8 sm:px-8">
          <p className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-dim">
            © 2026 {site.brand.name} · {site.location}
          </p>
          <div className="flex items-center gap-6">
            <a
              href={`mailto:${site.email}`}
              className="link-line font-mono text-[9.5px] uppercase tracking-[0.14em] text-muted transition-colors hover:text-ink"
            >
              Email ↗
            </a>
            <Link
              href="/"
              className="link-line font-mono text-[9.5px] uppercase tracking-[0.14em] text-muted transition-colors hover:text-ink"
            >
              Back to site ↑
            </Link>
          </div>
        </div>
      </footer>
    </>
  );
}
