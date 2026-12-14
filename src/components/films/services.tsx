import { Reveal } from "@/components/reveal";
import { site } from "@/content/films";

export function ServicesSection() {
  return (
    <section
      id="services"
      className="mx-auto max-w-[1120px] scroll-mt-28 px-5 py-20 sm:px-8 sm:py-28"
    >
      <Reveal>
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-line pb-6">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
              Services
            </p>
            <h2 className="mt-3 font-display text-[clamp(46px,7vw,84px)] font-black uppercase leading-[0.88] tracking-[-0.01em] text-ink">
              What I do
            </h2>
          </div>
          <p className="max-w-[36ch] text-[13px] leading-relaxed text-muted">
            From the first frame to the final upload — one person, fewer
            hand-offs, no mismatched versions.{" "}
            <span className="text-ink">Turnaround: 2 days – 1 week.</span>
          </p>
        </div>
      </Reveal>

      <div className="grid border-t border-line sm:grid-cols-2">
        {site.services.map((service, index) => {
          const wide =
            site.services.length % 2 === 1 && index === site.services.length - 1;

          return (
            <Reveal
              key={service.title}
              delay={index * 60}
              className={wide ? "sm:col-span-2" : ""}
            >
              <article
                className={`group flex h-full flex-col border-b border-line py-8 ${
                  wide ? "sm:pr-0" : "sm:odd:pr-10 sm:even:border-l sm:even:pl-10"
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <h3 className="font-display text-[30px] font-bold uppercase leading-none tracking-wide text-ink transition-colors duration-300 group-hover:text-accent">
                    {service.title}
                  </h3>
                </div>
                <p className="mt-3 max-w-[40ch] text-[13px] leading-relaxed text-muted">
                  {service.body}
                </p>
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="border border-line px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.1em] text-dim"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
