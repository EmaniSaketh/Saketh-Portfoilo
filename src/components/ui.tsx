import Image from "next/image";
import type { ReactNode } from "react";

/** Styled tag used for stacks and labels. */
export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="border border-line px-2 py-[3px] font-mono text-[9px] uppercase tracking-[0.09em] text-muted">
      {children}
    </span>
  );
}

export function SectionHead({
  title,
  meta,
  id,
}: {
  title: string;
  meta?: string;
  id?: string;
}) {
  return (
    <div
      id={id}
      className="mb-10 flex items-end justify-between gap-6 border-b border-line pb-4"
    >
      <h2 className="font-display text-[26px] font-medium tracking-tight text-ink sm:text-[30px]">
        {title}
      </h2>
      {meta ? (
        <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.14em] text-dim">
          {meta}
        </span>
      ) : null}
    </div>
  );
}

/**
 * A media well. Renders the real image once you drop a file into
 * /public and pass `src`; until then it shows a labelled dashed placeholder
 * so you can see exactly what's missing.
 */
export function Frame({
  src,
  alt,
  label,
  caption,
  aspect = "16 / 10",
  priority = false,
  className = "",
}: {
  src?: string;
  alt?: string;
  label: string;
  caption?: string;
  aspect?: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    <figure className={className}>
      <div
        className="media-slot relative overflow-hidden border border-line"
        style={{ aspectRatio: aspect }}
      >
        {src ? (
          <Image
            src={src}
            alt={alt ?? label}
            fill
            priority={priority}
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        ) : (
          <div className="absolute inset-0 grid place-items-center p-6">
            <span className="border border-dashed border-[#2c2c36] bg-bg/60 px-3 py-1.5 text-center font-mono text-[9.5px] uppercase tracking-[0.15em] text-[#4e4e5c]">
              {label}
            </span>
          </div>
        )}
      </div>
      {caption ? (
        <figcaption className="mt-2 font-mono text-[10px] uppercase tracking-[0.1em] text-dim">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}

export function Arrow() {
  return (
    <span aria-hidden className="inline-block transition-transform duration-300">
      →
    </span>
  );
}
