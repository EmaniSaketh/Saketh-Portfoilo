import { CountUp } from "@/components/count-up";
import { Reveal } from "@/components/reveal";
import { site } from "@/content/site";

export function Metrics() {
  const hasSamples = site.metrics.some((m) => m.sample);

  return (
    <section className="border-b border-line bg-bg-2" aria-label="Key numbers">
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4">
          {site.metrics.map((metric, i) => (
            <div
              key={metric.label}
              className={`border-line px-1 py-7 sm:px-6 ${
                i < site.metrics.length - 1 ? "border-r" : ""
              } ${i < 2 ? "border-b lg:border-b-0" : ""} ${
                i === 1 ? "border-r-0 lg:border-r" : ""
              }`}
            >
              <div className="mb-2 font-display text-[30px] leading-none tracking-[-0.03em] text-ink sm:text-[34px]">
                <CountUp
                  value={metric.value}
                  decimals={metric.decimals ?? 0}
                  suffix={metric.suffix ?? ""}
                />
                {metric.sample ? (
                  <sup
                    title="Placeholder figure — replace with your real number"
                    className="ml-1 font-mono text-[10px] text-dim"
                  >
                    *
                  </sup>
                ) : null}
              </div>
              <p className="max-w-[24ch] text-[11.5px] leading-snug text-muted">
                {metric.label}
              </p>
            </div>
          ))}
        </div>
      </div>
      {hasSamples ? (
        <div className="mx-auto max-w-[1180px] px-5 pb-4 sm:px-8">
          <p className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-[#3f3f4a]">
            * placeholder — swap in the measured value
          </p>
        </div>
      ) : null}
    </section>
  );
}

export function MetricsReveal() {
  return (
    <Reveal>
      <Metrics />
    </Reveal>
  );
}
