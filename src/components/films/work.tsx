"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Reveal } from "@/components/reveal";
import { site, type Film } from "@/content/films";

const ALL = "All";
const CATEGORIES = ["Reels", "Events"] as const;
const FILTERS = [ALL, ...CATEGORIES] as const;

type Filter = (typeof FILTERS)[number];

function youtubeId(url: string): string | null {
  const match = url.match(
    /(?:youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/)|youtu\.be\/)([\w-]{11})/,
  );
  return match ? match[1] : null;
}

function vimeoId(url: string): string | null {
  const match = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  return match ? match[1] : null;
}

function sourceLabel(url: string): string {
  if (url.includes("instagram.com")) return "Instagram";
  if (url.includes("vimeo.com")) return "Vimeo";
  return "YouTube";
}

function posterFor(film: Film): string | undefined {
  if (film.thumb) return film.thumb;
  if (film.external) {
    const id = youtubeId(film.external);
    if (id) return `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`;
  }
  return undefined;
}

/** maxres isn't generated for every upload — fall back to the 480px still. */
function fallbackPoster(film: Film): string | undefined {
  if (film.external) {
    const id = youtubeId(film.external);
    if (id) return `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
  }
  return undefined;
}

function FilmPoster({
  film,
  className = "",
  priority = false,
  children,
}: {
  film: Film;
  className?: string;
  priority?: boolean;
  children?: ReactNode;
}) {
  const [failed, setFailed] = useState(false);
  const src = failed ? fallbackPoster(film) : posterFor(film);

  return (
    <div
      className={`poster relative overflow-hidden bg-[#0b0a09] ${className}`}
      style={{ "--tint": film.tint } as CSSProperties}
    >
      {src ? (
        <Image
          src={src}
          alt=""
          fill
          priority={priority}
          sizes="(max-width: 640px) 100vw, 50vw"
          onError={() => setFailed(true)}
          className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
        />
      ) : (
        <>
          <div
            aria-hidden
            className="absolute inset-0"
            style={{
              background: `radial-gradient(circle at 28% 18%, ${film.tint}40, transparent 58%), linear-gradient(155deg, #171410 0%, #0a0908 72%)`,
            }}
          />
          <div aria-hidden className="absolute inset-0 grid place-items-center p-6">
            <span className="text-center font-display text-[clamp(22px,4vw,42px)] font-black uppercase leading-[0.9] tracking-wide text-ink/15">
              {film.title}
            </span>
          </div>
        </>
      )}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-t from-black/70 via-black/10 to-transparent"
      />
      {children}
    </div>
  );
}

function FilmMedia({ film }: { film: Film }) {
  if (film.external) {
    const yt = youtubeId(film.external);
    if (yt) {
      return (
        <iframe
          className="absolute inset-0 h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${yt}?autoplay=1&rel=0`}
          title={film.title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      );
    }

    const vimeo = vimeoId(film.external);
    if (vimeo) {
      return (
        <iframe
          className="absolute inset-0 h-full w-full"
          src={`https://player.vimeo.com/video/${vimeo}?autoplay=1`}
          title={film.title}
          allow="autoplay; fullscreen; picture-in-picture"
          allowFullScreen
        />
      );
    }

    /* Instagram (and anything else) blocks embedding — hand off cleanly. */
    return (
      <a
        href={film.external}
        target="_blank"
        rel="noreferrer noopener"
        className="absolute inset-0 grid place-items-center p-6"
        style={{
          background: `radial-gradient(circle at 50% 26%, ${film.tint}33, transparent 62%), linear-gradient(160deg, #151210 0%, #080807 80%)`,
        }}
      >
        <span className="text-center">
          <span className="block font-display text-[clamp(26px,5vw,42px)] font-black uppercase leading-[0.9] tracking-wide text-ink/80">
            {film.title}
          </span>
          <span className="mt-4 inline-flex items-center gap-2 border border-accent/50 bg-accent/10 px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.14em] text-accent">
            Watch on {sourceLabel(film.external)}
            <span aria-hidden>↗</span>
          </span>
        </span>
      </a>
    );
  }

  if (film.video) {
    return (
      <video
        className="absolute inset-0 h-full w-full bg-black object-cover"
        src={film.video}
        poster={posterFor(film)}
        controls
        autoPlay
        playsInline
      >
        Your browser cannot play this video.
      </video>
    );
  }

  return (
    <div
      className="absolute inset-0 grid place-items-center"
      style={{
        background: `radial-gradient(circle at 50% 30%, ${film.tint}26, transparent 62%), #0a0908`,
      }}
    >
      <div className="text-center">
        <p className="font-display text-[30px] font-black uppercase leading-none tracking-wide text-ink/70">
          In the edit
        </p>
        <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-dim">
          Video coming soon
        </p>
      </div>
    </div>
  );
}

export function WorkGrid() {
  const [filter, setFilter] = useState<Filter>(ALL);
  const [active, setActive] = useState<Film | null>(null);
  const [archiveOpen, setArchiveOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const visible = useMemo(
    () =>
      filter === ALL
        ? site.films
        : site.films.filter((film) => film.category === filter),
    [filter],
  );

  /* The on-site archive: every film, plus the other cuts in the featured series. */
  const archive = useMemo<Film[]>(() => {
    const series: Film[] = (site.featured.more ?? []).map((item, i) => {
      const [name, runtime] = item.label.split(" · ");
      return {
        slug: `hitam-usp-${String(i + 2).padStart(2, "0")}`,
        title: name,
        client: site.featured.client,
        category: site.featured.category,
        duration: runtime,
        year: site.featured.year,
        blurb: `${site.featured.title} — cut ${i + 2} of ${
          (site.featured.more?.length ?? 0) + 1
        }, from the same campus shoot.`,
        external: item.href,
        tint: site.featured.tint,
      };
    });
    return [site.featured, ...series, ...site.films];
  }, []);

  const open = archiveOpen || active !== null;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <section
      id="work"
      className="mx-auto max-w-[1120px] scroll-mt-28 px-5 pb-14 pt-20 sm:px-8 sm:pb-16 sm:pt-28"
    >
      <Reveal>
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-line pb-6">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
              Portfolio
            </p>
            <h2 className="mt-3 font-display text-[clamp(46px,7vw,84px)] font-black uppercase leading-[0.88] tracking-[-0.01em] text-ink">
              My projects
            </h2>
          </div>
          <p className="max-w-[34ch] text-[13px] leading-relaxed text-muted">
            Recent cuts for brands, campuses and creators. Press play on any
            card — the full archive opens right here.
          </p>
        </div>
      </Reveal>

      {filter === ALL ? (
        <Reveal>
          <button
            type="button"
            onClick={() => setActive(site.featured)}
            className="group mt-8 block w-full text-left"
            aria-label={`Play ${site.featured.title}`}
          >
            <FilmPoster
              film={site.featured}
              priority
              className="aspect-[16/10] border border-line transition-colors duration-300 group-hover:border-accent sm:aspect-[21/9]"
            >
              <span
                aria-hidden
                className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-24 bg-gradient-to-b from-black/65 to-transparent"
              />
              <span className="absolute left-4 top-3 z-10 bg-black/55 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.18em] text-ink/80 backdrop-blur-sm">
                Featured / {site.featured.client}
              </span>
              <span className="play-mark absolute left-1/2 top-1/2 z-10 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-ink text-ink-on-accent shadow-[0_20px_60px_-20px_rgba(0,0,0,0.9)] transition-transform duration-300 group-hover:scale-110 sm:h-20 sm:w-20" />
              <span className="absolute bottom-4 left-4 right-4 z-10 flex flex-wrap items-end justify-between gap-3">
                <span className="font-display text-[28px] font-black uppercase leading-none tracking-wide text-ink sm:text-[40px]">
                  {site.featured.title}
                </span>
                <span className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-ink/70">
                  Play the film ↗
                </span>
              </span>
            </FilmPoster>
          </button>
        </Reveal>
      ) : null}

      <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter work">
          {FILTERS.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setFilter(item)}
              aria-pressed={filter === item}
              className={`rounded-full border px-4 py-2 font-mono text-[10px] uppercase tracking-[0.12em] transition-colors ${
                filter === item
                  ? "border-accent bg-accent text-ink-on-accent"
                  : "border-line text-muted hover:border-muted hover:text-ink"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8 grid gap-x-5 gap-y-10 sm:grid-cols-2">
        {visible.map((film, index) => (
          <Reveal key={film.slug} delay={(index % 2) * 80}>
            <button
              type="button"
              onClick={() => setActive(film)}
              className="group flex w-full flex-col text-left"
              aria-label={`Play ${film.title}`}
            >
              <FilmPoster
                film={film}
                className="aspect-video border border-line transition-colors duration-300 group-hover:border-accent"
              >
                <span className="absolute left-3 top-3 z-10 bg-black/55 px-1.5 py-0.5 font-mono text-[10px] tracking-[0.14em] text-ink/80 backdrop-blur-sm">
                  {String(index + 1).padStart(2, "0")}
                </span>
                {film.duration ? (
                  <span className="absolute bottom-3 right-3 z-10 bg-black/70 px-2 py-0.5 font-mono text-[10px] tracking-[0.08em] text-ink backdrop-blur-sm">
                    {film.duration}
                  </span>
                ) : null}
                <span className="play-mark absolute left-1/2 top-1/2 z-10 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-ink text-ink-on-accent transition-transform duration-300 group-hover:scale-110" />
              </FilmPoster>

              <div className="mt-4 flex items-baseline justify-between gap-4">
                <h3 className="font-display text-[27px] font-bold uppercase leading-none tracking-wide text-ink transition-colors duration-300 group-hover:text-accent">
                  {film.title}
                </h3>
                <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.08em] text-dim">
                  {film.client}
                </span>
              </div>
              <p className="mt-2 max-w-[46ch] text-[13px] leading-relaxed text-muted">
                {film.blurb}
              </p>
              <span className="mt-3 font-mono text-[9px] uppercase tracking-[0.16em] text-dim">
                {film.category}
              </span>
            </button>
          </Reveal>
        ))}
      </div>

      <div className="mt-14 flex flex-col items-center gap-3">
        <button
          type="button"
          onClick={() => setArchiveOpen(true)}
          className="cta-glow inline-flex items-center gap-2.5 border border-accent/40 bg-accent/[0.06] px-5 py-3 font-mono text-[10px] uppercase tracking-[0.16em] text-accent transition-colors hover:border-accent hover:bg-accent hover:text-ink-on-accent"
        >
          <span className="pulse-dot relative block h-1.5 w-1.5 rounded-full bg-accent" />
          More works
          <span aria-hidden>→</span>
        </button>
        <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-dim">
          {archive.length} films · plays on this page
        </p>
      </div>

      <dialog
        ref={dialogRef}
        onClose={() => {
          setActive(null);
          setArchiveOpen(false);
        }}
        onClick={(event) => {
          if (event.target === dialogRef.current) {
            setActive(null);
            setArchiveOpen(false);
          }
        }}
        className={`m-auto max-h-[calc(100svh-24px)] max-w-none overflow-y-auto border border-line bg-panel p-0 text-ink ${
          active
            ? "w-[min(760px,calc(100vw-24px))]"
            : "w-[min(1040px,calc(100vw-24px))]"
        }`}
      >
        {active ? (
          <div>
            <div
              className={
                active.vertical
                  ? "relative mx-auto aspect-[9/16] w-full max-w-[340px] bg-black"
                  : "relative aspect-video w-full bg-black"
              }
            >
              <FilmMedia film={active} />
              <button
                type="button"
                onClick={() => setActive(null)}
                aria-label="Close video"
                className="absolute right-3 top-3 z-20 grid h-9 w-9 place-items-center border border-white/20 bg-black/70 font-mono text-[13px] text-ink backdrop-blur-sm transition-colors hover:border-accent hover:text-accent"
              >
                ✕
              </button>
            </div>

            <div className="flex flex-col gap-4 p-5 sm:p-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-dim">
                    {[active.client, active.category, active.duration]
                      .filter(Boolean)
                      .join(" · ")}
                  </p>
                  <h3 className="mt-2 font-display text-[34px] font-black uppercase leading-none tracking-wide text-ink sm:text-[42px]">
                    {active.title}
                  </h3>
                </div>
              </div>

              <p className="max-w-[64ch] text-[13.5px] leading-relaxed text-muted">
                {active.blurb}
              </p>

              {active.more?.length ? (
                <div className="border-t border-line pt-4">
                  <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-dim">
                    Also in this series
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {active.more.map((item) => (
                      <a
                        key={item.href}
                        href={item.href}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="inline-flex items-center gap-2 border border-line px-3 py-2 font-mono text-[10px] uppercase tracking-[0.1em] text-muted transition-colors hover:border-accent hover:text-accent"
                      >
                        {item.label}
                        <span aria-hidden>↗</span>
                      </a>
                    ))}
                  </div>
                </div>
              ) : null}

              <div className="flex flex-wrap items-center gap-3 border-t border-line pt-4">
                {archiveOpen ? (
                  <button
                    type="button"
                    onClick={() => setActive(null)}
                    className="inline-flex items-center gap-2 border border-line px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.12em] text-ink transition-colors hover:border-accent hover:text-accent"
                  >
                    <span aria-hidden>←</span>
                    All works
                  </button>
                ) : null}
                {active.external ? (
                  <a
                    href={active.external}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-2 border border-line px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.12em] text-ink transition-colors hover:border-accent hover:text-accent"
                  >
                    Open on {sourceLabel(active.external)}
                    <span aria-hidden>↗</span>
                  </a>
                ) : null}
                <button
                  type="button"
                  onClick={() => {
                    setActive(null);
                    setArchiveOpen(false);
                  }}
                  className="inline-flex items-center gap-2 bg-accent px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.12em] text-ink-on-accent transition-colors hover:bg-accent-soft"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        ) : archiveOpen ? (
          <div className="p-5 sm:p-7">
            <div className="flex items-start justify-between gap-4 border-b border-line pb-5">
              <div>
                <p className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-accent">
                  Archive
                </p>
                <h3 className="mt-2 font-display text-[36px] font-black uppercase leading-none tracking-wide text-ink sm:text-[46px]">
                  All works
                </h3>
                <p className="mt-2 font-mono text-[9.5px] uppercase tracking-[0.14em] text-dim">
                  {archive.length} films · pick one to play it right here
                </p>
              </div>
              <button
                type="button"
                onClick={() => setArchiveOpen(false)}
                aria-label="Close archive"
                className="grid h-9 w-9 shrink-0 place-items-center border border-line font-mono text-[13px] text-ink transition-colors hover:border-accent hover:text-accent"
              >
                ✕
              </button>
            </div>

            <div className="mt-6 grid gap-x-4 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
              {archive.map((film) => (
                <button
                  key={film.slug}
                  type="button"
                  onClick={() => setActive(film)}
                  className="group w-full text-left"
                  aria-label={`Play ${film.title}`}
                >
                  <FilmPoster
                    film={film}
                    className="aspect-video border border-line transition-colors duration-300 group-hover:border-accent"
                  >
                    {film.duration ? (
                      <span className="absolute bottom-2.5 right-2.5 z-10 bg-black/70 px-1.5 py-0.5 font-mono text-[9.5px] tracking-[0.08em] text-ink backdrop-blur-sm">
                        {film.duration}
                      </span>
                    ) : null}
                    <span className="play-mark absolute left-1/2 top-1/2 z-10 grid h-10 w-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-ink text-ink-on-accent transition-transform duration-300 group-hover:scale-110" />
                  </FilmPoster>
                  <span className="mt-3 flex items-baseline justify-between gap-3">
                    <span className="font-display text-[19px] font-bold uppercase leading-none tracking-wide text-ink transition-colors duration-300 group-hover:text-accent">
                      {film.title}
                    </span>
                    <span className="shrink-0 font-mono text-[9px] uppercase tracking-[0.08em] text-dim">
                      {film.client}
                    </span>
                  </span>
                  <span className="mt-1.5 block font-mono text-[8.5px] uppercase tracking-[0.16em] text-dim">
                    {film.category}
                  </span>
                </button>
              ))}
            </div>
          </div>
        ) : null}
      </dialog>
    </section>
  );
}
