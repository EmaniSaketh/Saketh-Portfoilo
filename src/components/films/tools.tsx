import Image from "next/image";
import { Reveal } from "@/components/reveal";
import { site } from "@/content/films";

const SEGMENTS = 4;

export function ToolsSection() {
  return (
    <section
      id="tools"
      className="mx-auto max-w-[1120px] scroll-mt-28 px-5 pb-2 pt-20 sm:px-8 sm:pb-4 sm:pt-24"
    >
      <Reveal>
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-line pb-6">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
              Tools
            </p>
            <h2 className="mt-3 font-display text-[clamp(46px,7vw,84px)] font-black uppercase leading-[0.88] tracking-[-0.01em] text-ink">
              Tools I use
            </h2>
          </div>
          <p className="max-w-[36ch] text-[13px] leading-relaxed text-muted">
            The stack behind every cut, thumbnail and post — and how far along I
            am with each one.
          </p>
        </div>
      </Reveal>

      <div className="grid border-t border-line sm:grid-cols-2">
        {site.tools.map((tool, index) => {
          const wide =
            site.tools.length % 2 === 1 && index === site.tools.length - 1;
          const score = tool.level === "Advanced" ? SEGMENTS : 1;

          return (
            <Reveal
              key={tool.name}
              delay={index * 60}
              className={wide ? "sm:col-span-2" : ""}
            >
              <article
                className={`group flex h-full items-center gap-4 border-b border-line py-6 ${
                  wide ? "sm:pr-0" : "sm:odd:pr-10 sm:even:border-l sm:even:pl-10"
                }`}
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center">
                  {tool.logo ? (
                    <Image
                      src={tool.logo}
                      alt=""
                      width={44}
                      height={44}
                      className="h-11 w-11 rounded-[10px] object-cover ring-1 ring-white/10"
                    />
                  ) : (
                    <span className="grid h-12 w-12 place-items-center border border-line bg-panel font-display text-[15px] font-black uppercase tracking-wide text-ink/60 transition-colors duration-300 group-hover:border-accent/60 group-hover:text-accent">
                      {tool.mark}
                    </span>
                  )}
                </span>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3 className="font-display text-[22px] font-bold uppercase leading-none tracking-wide text-ink transition-colors duration-300 group-hover:text-accent">
                      {tool.name}
                    </h3>
                    <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-dim">
                      {tool.level}
                    </span>
                  </div>
                  <div className="mt-3 flex gap-1" aria-hidden>
                    {Array.from({ length: SEGMENTS }).map((_, segment) => (
                      <span
                        key={segment}
                        className={`h-1 flex-1 ${
                          segment < score ? "bg-accent" : "bg-line"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
