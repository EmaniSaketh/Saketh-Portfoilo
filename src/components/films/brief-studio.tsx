"use client";

import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import { Reveal } from "@/components/reveal";
import { site } from "@/content/films";

type Service = {
  id: string;
  title: string;
  line: string;
  tags: readonly string[];
  countLabel: string;
  countName: string;
  max: number;
  presets: readonly number[];
  location?: boolean;
  options?: readonly string[];
  optionsLabel?: string;
  optionsName?: string;
  /** Free-form request — no fixed counter, the title comes from the picker. */
  custom?: boolean;
};

const CORE_SERVICES: readonly Service[] = [
  {
    id: "video-editing",
    title: "Video editing",
    line: "Reels, YouTube cuts, ads and event films — pacing, colour and sound handled end to end.",
    tags: ["Reels", "YouTube", "Ads", "Event films"],
    countLabel: "How many edits?",
    countName: "Edits",
    max: 20,
    presets: [1, 3, 5, 10],
  },
  {
    id: "video-shoots",
    title: "Video shoots",
    line: "On-location coverage for events, brand films and reels — framing, lighting and clean audio on the day.",
    tags: ["Events", "Interviews", "Brand films"],
    countLabel: "How many shoot days?",
    countName: "Shoot days",
    max: 10,
    presets: [1, 2, 3, 5],
    location: true,
  },
];

const OTHER_SERVICE: Service = {
  id: "other-services",
  title: "Other service",
  line: "Writing, design, thumbnails, long-form or short-form — tell me what you need and I'll scope it.",
  tags: ["Writing", "Design", "Thumbnails", "Long & short form"],
  countLabel: "How many pieces?",
  countName: "Pieces",
  max: 30,
  presets: [1, 3, 5, 10],
  custom: true,
};

const SERVICES: readonly Service[] = [...CORE_SERVICES, OTHER_SERVICE];

const OTHER_KINDS = [
  "Content writing",
  "Reels editing",
  "Graphic designing",
  "Thumbnails",
  "Long format videos",
  "Short format videos",
  "Other",
] as const;

const FIELD =
  "w-full border border-line bg-bg px-3.5 py-3 text-[13.5px] text-ink placeholder:text-dim transition-colors focus:border-accent focus:outline-none";

const LABEL =
  "mb-3 block font-mono text-[9px] uppercase tracking-[0.16em] text-dim";

const chipClass = (active: boolean) =>
  `rounded-full border px-4 py-2 text-[12.5px] transition-colors ${
    active
      ? "border-accent bg-accent text-ink-on-accent"
      : "border-line text-muted hover:border-muted hover:text-ink"
  }`;

export function BriefStudio() {
  const [serviceId, setServiceId] = useState<string | null>(null);
  const [counts, setCounts] = useState<Record<string, number>>({});
  const [where, setWhere] = useState("");
  const [picks, setPicks] = useState<string[]>([]);
  const [timeline, setTimeline] = useState(
    site.quote.timelines[site.quote.timelines.length - 1],
  );
  const [name, setName] = useState("");
  const [about, setAbout] = useState("");
  const [requirements, setRequirements] = useState("");
  const [references, setReferences] = useState("");
  const [notes, setNotes] = useState("");
  const [otherOpen, setOtherOpen] = useState(false);
  const [otherPick, setOtherPick] = useState<string | null>(null);
  const [otherSpec, setOtherSpec] = useState("");
  const [customTitle, setCustomTitle] = useState("");
  const [customDetail, setCustomDetail] = useState("");
  const [status, setStatus] = useState("");
  const briefRef = useRef<HTMLPreElement>(null);

  const service = SERVICES.find((item) => item.id === serviceId) ?? null;
  const count = service ? (counts[service.id] ?? 1) : 1;
  const serviceLabel = service
    ? service.custom
      ? [customTitle, customDetail].filter(Boolean).join(" — ")
      : service.title
    : "";

  const brief = useMemo(() => {
    if (!service) return "";

    const lines = ["PROJECT BRIEF / SAKETHFILMS", `Service: ${serviceLabel}`];

    if (!service.custom) {
      lines.push(`${service.countName}: ${count}`);
    }

    if (service.options && picks.length) {
      lines.push(`${service.optionsName}: ${picks.join(", ")}`);
    }
    if (service.location) {
      lines.push(`Location: ${where.trim() || "—"}`);
    }

    lines.push(
      `Timeline: ${timeline}`,
      `Name: ${name.trim() || "—"}`,
      `Project: ${about.trim() || "—"}`,
      `Requirements: ${requirements.trim() || "—"}`,
    );

    if (references.trim()) lines.push(`References: ${references.trim()}`);
    if (notes.trim()) lines.push(`Special notes: ${notes.trim()}`);

    return lines.join("\n");
  }, [
    service,
    serviceLabel,
    count,
    picks,
    where,
    timeline,
    name,
    about,
    requirements,
    references,
    notes,
  ]);

  const subject = `Project brief — ${serviceLabel || "SakethFilms"}${
    name.trim() ? ` — ${name.trim()}` : ""
  }`;
  const mailto = `mailto:${site.email}?subject=${encodeURIComponent(
    subject,
  )}&body=${encodeURIComponent(brief)}`;
  /* mailto: does nothing on machines without a mail app, so offer the web inboxes too */
  const gmail = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    site.email,
  )}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(brief)}`;
  const whatsapp = `https://wa.me/${site.phone.replace(/\D/g, "")}?text=${encodeURIComponent(
    brief,
  )}`;
  /* Instagram can't prefill a DM — ig.me opens the chat directly instead. */
  const instagramHref =
    site.socials.find((social) => social.label === "Instagram")?.href ?? "";
  const instagramHandle =
    instagramHref.split("/").filter(Boolean).pop() ?? "sakethfilms";
  const instagramDm = `https://ig.me/m/${instagramHandle}`;

  const choose = (id: string, title = "", detail = "") => {
    setServiceId(id);
    setCustomTitle(title);
    setCustomDetail(detail);
    setStatus("");
    setPicks([]);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const reset = () => {
    setServiceId(null);
    setCustomTitle("");
    setCustomDetail("");
    setStatus("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const setCount = (value: number) => {
    if (!service) return;
    setStatus("");
    setCounts((current) => ({ ...current, [service.id]: value }));
  };

  const togglePick = (value: string) => {
    setStatus("");
    setPicks((current) =>
      current.includes(value)
        ? current.filter((item) => item !== value)
        : [...current, value],
    );
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(brief);
      setStatus("Copied — paste it into an email, WhatsApp or a DM.");
    } catch {
      const el = briefRef.current;
      if (el) {
        const range = document.createRange();
        range.selectNodeContents(el);
        const selection = window.getSelection();
        selection?.removeAllRanges();
        selection?.addRange(range);
      }
      setStatus("Selected — copy it with your device's copy option.");
    }
  };

  /* Instagram can't prefill a DM, so copy the brief as the chat opens. */
  const copyForDm = () => {
    if (!navigator.clipboard?.writeText) return;
    navigator.clipboard.writeText(brief).catch(() => {});
    setStatus("Brief copied — paste it into the Instagram chat.");
  };

  /* ---------------- step one: pick a service ---------------- */
  if (!service) {
    return (
      <section className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 ember-glow glow-pulse opacity-50"
        />

        <div className="relative mx-auto max-w-[1120px] px-5 pb-24 pt-10 sm:px-8 sm:pt-14">
          <Link
            href="/"
            className="link-line inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-muted transition-colors hover:text-ink"
          >
            <span aria-hidden>←</span> Back to site
          </Link>

          <div className="mt-12 grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,26ch)] lg:items-end">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
                Project brief
              </p>
              <h1 className="mt-4 max-w-[13ch] font-display text-[clamp(48px,8vw,104px)] font-black uppercase leading-[0.84] tracking-[-0.01em] text-ink">
                What are we making<span className="text-accent">?</span>
              </h1>
            </div>
            <p className="text-[13.5px] leading-relaxed text-muted">
              Pick a service to start. Everything you type builds a brief you
              can copy or email me — nothing is sent on its own.
            </p>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2">
            {CORE_SERVICES.map((item, index) => (
              <Reveal key={item.id} delay={index * 70}>
                <button
                  type="button"
                  onClick={() => choose(item.id)}
                  className="group relative flex h-full w-full flex-col items-start overflow-hidden border border-line bg-panel p-6 text-left transition-colors duration-300 hover:border-accent focus-visible:border-accent"
                >
                  <span
                    aria-hidden
                    className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-accent/15 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
                  />
                  <span className="flex w-full items-center justify-between gap-3">
                    <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-dim">
                      Service
                    </span>
                    <span
                      aria-hidden
                      className="font-mono text-[13px] text-dim transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                    >
                      ↗
                    </span>
                  </span>
                  <span className="mt-7 font-display text-[32px] font-black uppercase leading-none tracking-wide text-ink transition-colors duration-300 group-hover:text-accent">
                    {item.title}
                  </span>
                  <span className="mt-3 text-[13px] leading-relaxed text-muted">
                    {item.line}
                  </span>
                  <span className="mt-5 flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="border border-line px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.1em] text-dim"
                      >
                        {tag}
                      </span>
                    ))}
                  </span>
                  <span className="mt-auto inline-flex items-center gap-2 pt-8 font-mono text-[9.5px] uppercase tracking-[0.14em] text-accent">
                    Start the brief
                    <span aria-hidden>→</span>
                  </span>
                </button>
              </Reveal>
            ))}
          </div>

          <div className="mt-4 flex flex-col items-center">
            <button
              type="button"
              onClick={() => setOtherOpen((open) => !open)}
              aria-expanded={otherOpen}
              aria-controls="other-services-panel"
              className="group relative flex w-full flex-col items-center overflow-hidden border border-dashed border-line bg-panel/40 px-6 py-7 text-center transition-colors duration-300 hover:border-accent focus-visible:border-accent sm:w-[calc(50%-0.5rem)]"
            >
              <span
                aria-hidden
                className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-accent/15 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
              />
              <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-dim">
                Service
              </span>
              <span className="mt-2 inline-flex items-center gap-2 font-display text-[28px] font-black uppercase leading-none tracking-wide text-ink transition-colors duration-300 group-hover:text-accent">
                Other services
                <span
                  aria-hidden
                  className={`font-mono text-[13px] text-dim transition-transform duration-300 ${
                    otherOpen ? "rotate-45 text-accent" : ""
                  }`}
                >
                  +
                </span>
              </span>
              <span className="mt-2.5 max-w-[34ch] text-[12.5px] leading-relaxed text-muted">
                Writing, design, thumbnails, long &amp; short form — tell me
                what you need.
              </span>
            </button>

            {otherOpen ? (
              <div
                id="other-services-panel"
                className="mt-3 w-full max-w-[640px] border border-line bg-panel p-5 text-left sm:p-6"
              >
                <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-dim">
                  Pick what you need
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {OTHER_KINDS.map((kind) => (
                    <button
                      key={kind}
                      type="button"
                      onClick={() => {
                        setOtherPick(kind);
                        setOtherSpec("");
                      }}
                      aria-pressed={otherPick === kind}
                      className={chipClass(otherPick === kind)}
                    >
                      {kind}
                    </button>
                  ))}
                </div>

                {otherPick ? (
                  <div className="mt-5 border-t border-line pt-5">
                    <label htmlFor="brief-other-spec" className={LABEL}>
                      {otherPick === "Other"
                        ? "Which service do you need?"
                        : "Tell me exactly what you need"}
                    </label>
                    <input
                      id="brief-other-spec"
                      type="text"
                      value={otherSpec}
                      onChange={(event) => setOtherSpec(event.target.value)}
                      placeholder={
                        otherPick === "Other"
                          ? "Name the service in a line or two"
                          : "Quantity, format, platform, deadline — anything specific"
                      }
                      className={FIELD}
                    />
                    <button
                      type="button"
                      disabled={!otherSpec.trim()}
                      onClick={() =>
                        choose(OTHER_SERVICE.id, otherPick, otherSpec.trim())
                      }
                      className="mt-3 inline-flex w-full items-center justify-center gap-2 bg-accent px-6 py-3.5 font-mono text-[10.5px] uppercase tracking-[0.16em] text-ink-on-accent transition-colors hover:bg-accent-soft disabled:cursor-not-allowed disabled:bg-line disabled:text-dim"
                    >
                      Start the brief <span aria-hidden>→</span>
                    </button>
                  </div>
                ) : (
                  <p className="mt-5 border-t border-line pt-5 text-[12px] leading-relaxed text-dim">
                    Pick one above and I&apos;ll ask what exactly you need next.
                  </p>
                )}
              </div>
            ) : null}
          </div>

          <p className="mt-10 text-[12.5px] leading-relaxed text-dim">
            Not sure which one?{" "}
            <a
              href={`mailto:${site.email}`}
              className="link-line text-muted transition-colors hover:text-accent"
            >
              Tell me what you&apos;re working on
            </a>{" "}
            and I&apos;ll point you to it.
          </p>
        </div>
      </section>
    );
  }

  /* ---------------- step two: build the brief ---------------- */
  return (
    <section className="relative overflow-hidden">
      <div className="relative mx-auto max-w-[1120px] px-5 pb-24 pt-10 sm:px-8 sm:pt-14">
        <div className="flex flex-wrap items-start justify-between gap-6">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
              Project brief
            </p>
            <h1 className="mt-3 font-display text-[clamp(44px,6.6vw,86px)] font-black uppercase leading-[0.86] tracking-[-0.01em] text-ink">
              {service.custom ? customTitle : service.title}
            </h1>
            <p className="mt-4 max-w-[52ch] text-[13.5px] leading-relaxed text-muted">
              {service.custom ? customDetail : service.line}
            </p>
          </div>
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-2 border border-line px-4 py-2.5 font-mono text-[9.5px] uppercase tracking-[0.14em] text-muted transition-colors hover:border-accent hover:text-accent"
          >
            <span aria-hidden>←</span> Change service
          </button>
        </div>

        <div className="mt-9 flex items-center gap-3" aria-hidden>
          <span className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.16em] text-dim">
            <span className="h-1.5 w-1.5 rounded-full bg-accent/60" />
            Service
          </span>
          <span className="h-px flex-1 bg-line" />
          <span className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.16em] text-ink">
            <span className="pulse-dot relative h-1.5 w-1.5 rounded-full bg-accent" />
            Details
          </span>
          <span className="h-px flex-1 bg-line" />
          <span className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.16em] text-dim">
            Send
          </span>
        </div>

        <div className="mt-10 grid gap-10 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] md:items-start">
          <form
            onSubmit={(event) => event.preventDefault()}
            className="flex min-w-0 flex-col gap-7"
          >
            {!service.custom ? (
              <div className="border border-line bg-panel/60 p-5">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <label
                  htmlFor="brief-count"
                  className="pt-1 font-mono text-[9px] uppercase tracking-[0.16em] text-dim"
                >
                  {service.countLabel}
                </label>
                <output
                  htmlFor="brief-count"
                  className="font-display text-[46px] font-black leading-none tabular-nums text-accent"
                >
                  {count}
                </output>
              </div>
              <input
                id="brief-count"
                type="range"
                min={1}
                max={service.max}
                value={count}
                onChange={(event) => setCount(Number(event.target.value))}
                className="mt-5 w-full accent-accent"
              />
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex gap-1.5">
                  {service.presets.map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setCount(preset)}
                      aria-pressed={count === preset}
                      className={`border px-2.5 py-1 font-mono text-[10px] tabular-nums transition-colors ${
                        count === preset
                          ? "border-accent/60 bg-accent/10 text-accent"
                          : "border-line text-dim hover:border-muted hover:text-ink"
                      }`}
                    >
                      {preset}
                    </button>
                  ))}
                </div>
                <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-dim">
                  1 – {service.max}
                </span>
              </div>
            </div>
            ) : null}

            {service.location ? (
              <div>
                <label htmlFor="brief-where" className={LABEL}>
                  Where is the shoot?
                </label>
                <input
                  id="brief-where"
                  type="text"
                  value={where}
                  onChange={(event) => {
                    setStatus("");
                    setWhere(event.target.value);
                  }}
                  placeholder="Venue, city — or the area you're planning"
                  className={FIELD}
                />
              </div>
            ) : null}

            {service.options ? (
              <fieldset className="min-w-0">
                <legend className={LABEL}>{service.optionsLabel}</legend>
                <div className="flex flex-wrap gap-2">
                  {service.options.map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => togglePick(option)}
                      aria-pressed={picks.includes(option)}
                      className={chipClass(picks.includes(option))}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </fieldset>
            ) : null}

            <fieldset className="min-w-0">
              <legend className={LABEL}>When do you need it?</legend>
              <div className="flex flex-wrap gap-2">
                {site.quote.timelines.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => {
                      setStatus("");
                      setTimeline(item);
                    }}
                    aria-pressed={timeline === item}
                    className={chipClass(timeline === item)}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </fieldset>

            <div>
              <label htmlFor="brief-name" className={LABEL}>
                Your name
              </label>
              <input
                id="brief-name"
                type="text"
                autoComplete="name"
                value={name}
                onChange={(event) => {
                  setStatus("");
                  setName(event.target.value);
                }}
                placeholder="Who am I talking to?"
                className={FIELD}
              />
            </div>

            <div>
              <label htmlFor="brief-about" className={LABEL}>
                About the project
              </label>
              <textarea
                id="brief-about"
                rows={4}
                value={about}
                onChange={(event) => {
                  setStatus("");
                  setAbout(event.target.value);
                }}
                placeholder="What are you making, who is it for, and where will it live?"
                className={`${FIELD} resize-y`}
              />
            </div>

            <div>
              <label htmlFor="brief-reqs" className={LABEL}>
                Requirements
              </label>
              <textarea
                id="brief-reqs"
                rows={3}
                value={requirements}
                onChange={(event) => {
                  setStatus("");
                  setRequirements(event.target.value);
                }}
                placeholder="Deliverables, aspect ratios, music, brand guidelines…"
                className={`${FIELD} resize-y`}
              />
            </div>

            <div>
              <label htmlFor="brief-refs" className={LABEL}>
                Reference links{" "}
                <span className="text-dim/70">(optional)</span>
              </label>
              <textarea
                id="brief-refs"
                rows={3}
                value={references}
                onChange={(event) => {
                  setStatus("");
                  setReferences(event.target.value);
                }}
                placeholder="Paste links — references, moodboards, Drive folders, a video you liked."
                className={`${FIELD} resize-y`}
              />
            </div>

            <div>
              <label htmlFor="brief-notes" className={LABEL}>
                Special notes{" "}
                <span className="text-dim/70">(optional)</span>
              </label>
              <textarea
                id="brief-notes"
                rows={2}
                value={notes}
                onChange={(event) => {
                  setStatus("");
                  setNotes(event.target.value);
                }}
                placeholder="Anything else — hard deadlines, people to include, links to check."
                className={`${FIELD} resize-y`}
              />
            </div>
          </form>

          <aside className="min-w-0 md:sticky md:top-28">
            <div className="border border-line bg-panel">
              <div className="clapper h-5" aria-hidden />
              <div className="flex flex-col gap-4 p-5 sm:p-6">
                <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.18em] text-dim">
                  <span>Brief / live</span>
                  <span className="flex items-center gap-1.5 text-accent">
                    <span className="pulse-dot relative block h-1 w-1 rounded-full bg-accent" />
                    rec
                  </span>
                </div>

                <pre
                  ref={briefRef}
                  tabIndex={0}
                  className="min-h-[260px] whitespace-pre-wrap break-words font-mono text-[11.5px] leading-[1.8] text-[#d8d2ca]"
                >
                  {brief}
                </pre>

                <p className="border-t border-line-soft pt-4 font-mono text-[9px] uppercase tracking-[0.14em] text-dim">
                  {String(brief.length).padStart(3, "0")} characters · draft
                </p>
              </div>
            </div>

            <p className="mt-3 font-mono text-[11.5px] leading-relaxed tracking-[0.01em] text-muted">
              Make your work simple ;)
            </p>
          </aside>
        </div>

        <div className="mt-14 flex flex-col items-center">
          <div className="w-full max-w-[380px]">
            <button
              type="button"
              onClick={copy}
              className="inline-flex w-full items-center justify-center gap-2 bg-accent px-6 py-4 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-on-accent transition-colors hover:bg-accent-soft"
            >
              Copy brief
              <span aria-hidden className="text-[12px]">
                ⧉
              </span>
            </button>
            <a
              href={mailto}
              className="mt-3 inline-flex w-full items-center justify-center gap-2 border border-line px-6 py-4 font-mono text-[11px] uppercase tracking-[0.16em] text-ink transition-colors hover:border-accent hover:text-accent"
            >
              Email it to me <span aria-hidden>↗</span>
            </a>

            <p className="mt-5 text-center font-mono text-[9px] uppercase tracking-[0.16em] text-dim">
              Or send it straight from
            </p>
            <div className="mt-2.5 grid grid-cols-3 gap-2">
              <a
                href={gmail}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center justify-center gap-1.5 border border-line px-2 py-3 font-mono text-[10px] uppercase tracking-[0.1em] text-muted transition-colors hover:border-accent hover:text-accent"
              >
                Gmail <span aria-hidden>↗</span>
              </a>
              <a
                href={whatsapp}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center justify-center gap-1.5 border border-line px-2 py-3 font-mono text-[10px] uppercase tracking-[0.1em] text-muted transition-colors hover:border-accent hover:text-accent"
              >
                WhatsApp <span aria-hidden>↗</span>
              </a>
              <a
                href={instagramDm}
                target="_blank"
                rel="noreferrer noopener"
                onClick={copyForDm}
                className="inline-flex items-center justify-center gap-1.5 border border-line px-2 py-3 font-mono text-[10px] uppercase tracking-[0.1em] text-muted transition-colors hover:border-accent hover:text-accent"
              >
                Instagram <span aria-hidden>↗</span>
              </a>
            </div>
            <p className="mt-3 text-center font-mono text-[9px] leading-relaxed tracking-[0.1em] text-dim">
              Gmail and WhatsApp open a filled draft — just hit send.
              <br />
              Instagram copies the brief and opens our chat.
            </p>
          </div>

          <p
            role="status"
            aria-live="polite"
            className="mt-4 min-h-[1.3em] max-w-[46ch] text-center text-[11.5px] leading-relaxed text-muted"
          >
            {status || "Nothing sends until you press send."}
          </p>

          <Link
            href="/thanks"
            className="cta-glow mt-5 inline-flex w-full max-w-[380px] items-center justify-center gap-2.5 border border-accent/40 bg-accent/[0.06] px-6 py-4 font-mono text-[11px] uppercase tracking-[0.16em] text-accent transition-colors hover:border-accent hover:bg-accent hover:text-ink-on-accent"
          >
            <span className="pulse-dot relative block h-1.5 w-1.5 rounded-full bg-accent" />
            I&apos;ve sent it — continue
            <span aria-hidden>→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
