"use client";

import { useState } from "react";
import { workflows } from "@/content/flowcharts";

export function FlowchartTabs() {
  const [activeId, setActiveId] = useState(workflows[0].id);
  const active = workflows.find((flow) => flow.id === activeId) ?? workflows[0];

  return (
    <div>
      <div className="mb-5 flex items-end justify-between gap-4 border-b border-line pb-3">
        <h2 className="font-display text-[20px] font-medium tracking-[-0.01em] text-ink">
          Workflow maps
        </h2>
        <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-dim">
          {workflows.length} maps
        </span>
      </div>

      <div
        role="tablist"
        aria-label="Workflow maps"
        className="no-scrollbar flex gap-1 overflow-x-auto border-b border-line pb-px"
      >
        {workflows.map((flow) => {
          const selected = flow.id === activeId;
          return (
            <button
              key={flow.id}
              type="button"
              role="tab"
              id={`flow-tab-${flow.id}`}
              aria-selected={selected}
              aria-controls={`flow-panel-${flow.id}`}
              onClick={() => setActiveId(flow.id)}
              className={`shrink-0 border-b-2 px-3 py-2.5 font-mono text-[9.5px] uppercase tracking-[0.1em] transition-colors ${
                selected
                  ? "border-accent text-ink"
                  : "border-transparent text-muted hover:text-ink"
              }`}
            >
              <span className={selected ? "text-accent" : "text-dim"}>{flow.number}</span>{" "}
              {flow.tab}
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id={`flow-panel-${active.id}`}
        aria-labelledby={`flow-tab-${active.id}`}
        className="mt-6 border border-line bg-panel"
      >
        <div className="border-b border-line px-4 py-3 sm:px-5">
          <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-accent">
            {active.number} / {active.tab}
          </p>
          <p className="mt-1.5 font-display text-[15px] text-ink">{active.title}</p>
          <p className="mt-0.5 text-[11.5px] text-muted">{active.subtitle}</p>
        </div>

        <ol className="mx-auto max-w-[560px] px-4 py-6 sm:px-6">
          {active.steps.map((step, i) => (
            <li key={`${step.text}-${i}`}>
              <div
                className={`px-4 py-2.5 ${
                  step.kind === "decision"
                    ? "border border-dashed border-[#3a3a46] bg-panel-2"
                    : step.kind === "start" || step.kind === "end"
                      ? "border border-accent/35 bg-accent/[0.05]"
                      : "border border-line bg-bg/40"
                }`}
              >
                {step.kind === "decision" ? (
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                    <span className="text-[12px] text-ink">{step.text}</span>
                    <span className="font-mono text-[9px] uppercase tracking-[0.1em] text-dim">
                      decision
                    </span>
                  </div>
                ) : (
                  <p className="text-center text-[12px] leading-snug text-[#c4c4ce]">
                    {step.text}
                  </p>
                )}

                {step.branch ? (
                  <p className="mt-1.5 border-t border-line-soft pt-1.5 font-mono text-[9.5px] leading-relaxed text-dim">
                    ↳ {step.branch}
                  </p>
                ) : null}
              </div>

              {i < active.steps.length - 1 ? (
                <p aria-hidden className="py-1 text-center font-mono text-[11px] text-dim">
                  ↓
                </p>
              ) : null}
            </li>
          ))}
        </ol>

        {active.note ? (
          <p className="border-t border-line px-4 py-3 text-[11px] leading-relaxed text-dim sm:px-5">
            {active.note}
          </p>
        ) : null}
      </div>
    </div>
  );
}
