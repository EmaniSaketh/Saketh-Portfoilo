export function VoiceVaultFlow() {
  return (
    <figure className="mt-10 border border-line bg-panel">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-4 py-2.5 sm:px-5">
        <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-dim">
          flow · microphone to unlock
        </span>
        <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-dim">
          offline · no cloud api
        </span>
      </div>

      <div className="grid p-4 sm:p-6 lg:grid-cols-[1fr_36px_1.25fr_36px_1fr] lg:items-stretch">
        <div className="border border-line bg-bg/40 p-4">
          <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-accent">
            01 · capture
          </p>
          <p className="mt-2 text-[12.5px] text-ink">Browser · React</p>
          <ul className="mt-3 space-y-1.5 text-[11.5px] leading-snug text-muted">
            <li>Email + password</li>
            <li>Mic capture · 16 kHz mono</li>
            <li>Transcript preview before submit</li>
          </ul>
        </div>

        <Arrow />

        <div className="border border-line bg-bg/40">
          <div className="p-4">
            <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-accent">
              02 · verify
            </p>
            <p className="mt-2 text-[12.5px] text-ink">Flask API</p>
          </div>
          <div className="border-t border-line px-4 py-3">
            <p className="font-mono text-[9px] uppercase tracking-[0.1em] text-dim">gate 1</p>
            <p className="mt-1 text-[11.5px] leading-snug text-[#b4b4be]">
              SQLite · email and password check
            </p>
          </div>
          <div className="border-t border-line px-4 py-3">
            <p className="font-mono text-[9px] uppercase tracking-[0.1em] text-dim">gate 2</p>
            <p className="mt-1 text-[11.5px] leading-snug text-[#b4b4be]">
              Vosk / Kaldi · spoken passphrase transcribed and matched, on the machine
            </p>
          </div>
        </div>

        <Arrow />

        <div className="border border-line bg-bg/40 p-4">
          <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-accent">
            03 · decide
          </p>
          <div className="mt-2 space-y-2">
            <p className="border border-accent/30 bg-accent/[0.06] px-2 py-1.5 text-[11.5px] text-accent">
              Gate 1 AND Gate 2 → vault unlocks
            </p>
            <p className="border border-line px-2 py-1.5 text-[11.5px] text-[#b4b4be]">
              Either one fails → access denied
            </p>
            <p className="border border-line px-2 py-1.5 text-[11.5px] text-[#b4b4be]">
              3 failures → 60 s software cooldown
            </p>
          </div>
        </div>
      </div>

      <figcaption className="border-t border-line px-4 py-3 text-[11px] leading-relaxed text-dim sm:px-5">
        Gate 2 matches the transcribed words, not the speaker — it is a second factor, not
        biometric identification.
      </figcaption>
    </figure>
  );
}

function Arrow() {
  return (
    <div className="flex items-center justify-center py-2 lg:py-0" aria-hidden>
      <span className="font-mono text-[13px] text-dim lg:hidden">↓</span>
      <span className="hidden font-mono text-[13px] text-dim lg:block">→</span>
    </div>
  );
}
