# Placeholders to replace

Everything below is a guess or a stand-in. Each item says where it lives, so you can
find and fix it in one pass. Anything not on this list came from your resume.

## Numbers — `src/content/site.ts`

These are marked `sample: true` in the content file and render with a small `*`
so you can see exactly what's still fake.

| Where | Current | Replace with |
| --- | --- | --- |
| `projects[2].metrics` → `Classes` | `Multi` | How many languages your NLI classifier outputs |

When a number is real, delete the `sample: true` line. The `*` marker and the
footnote under the strip disappear on their own once every metric is real.

The IIIT Hyderabad figures (6.07% / 2.03% / 45.25% / 26.9 hrs / ~2,000
transcripts / 39.26%) came from your internship portfolio PDF and are treated
as real, so they carry no marker.

## Before publishing the IIITH page

- **Dr. Vuppala's OK** — his name, the scores and the sample output are on the
  page. Get a quick confirmation before it goes public.
- **Certificate** — add it to `public/` and link it once you have it.
- **Optional** — Whisper Base scores *before* fine-tuning on the same test
  sets. That turns "6.07% WER" into "6.07% after fine-tuning", which is a
  stronger claim.

## Before publishing the VoiceVault page

- **Hash the stored passwords** before publishing the repo or recording a demo.
- **Scope** — the copy says "What I built" but the page deserves a line about what
  you did alone versus with the DRDL scientist. Confirm it.
- **No speaker check claim.** Matching a spoken passphrase is not speaker
  verification, so the page intentionally says "passphrase", never "biometric".
  Only add a speaker-check claim if you actually ran the test and the impersonator
  was rejected.
- **Don't use the generated diagrams / React component** from the first PDF — they
  claim "voice verified" and a DSP pipeline the engine doesn't run.

## Links — `src/content/site.ts`

- `cvUrl` — currently `/resume.docx` (your original Word file, copied into `public/`).
  Export a PDF, drop it in `portfolio/public/resume.pdf`, then change this to
  `"/resume.pdf"`. A PDF opens in the browser; a .docx downloads awkwardly.
- `projects[1].links` and `projects[2].links` — both point at your GitHub profile
  because I don't know the repo URLs. Swap in the actual repos.
- `projects[0].links` — points at `ltrc.iiit.ac.in`. If the lab work is confidential,
  delete the whole `links` array for that project; the "stays with the lab" note
  already reads as deliberate rather than missing.

## Images

Every visual is a dashed placeholder with a label describing what belongs there.
To fill one, drop the file in `portfolio/public/images/` and pass `src` to the
matching `<Frame>` component.

| Slot | Where | What to supply |
| --- | --- | --- |
| Project cards (home) | `src/components/project-card.tsx` | A 16:10 thumbnail per project |
| ASR page visuals | `src/app/work/[slug]/page.tsx` → `Frame` | Results table, training curve, raw-vs-corrected example |
| VoiceVault visuals | same | Signup step 2, transcript preview, lockout countdown, unlocked vault |
| NLI visuals | same | Confusion matrix, feature plots |

Portrait: the About section has a 4:5 slot at `site.about.portrait` — set it to
`"/images/portrait.jpg"` once the file is in `public/images/`. Until then it shows
a dashed placeholder (deliberately, so it's obvious it's waiting on you).

## Metadata

- `SITE_URL` in `src/app/layout.tsx` — currently `https://saketh.vercel.app`.
  Set it to your real domain, or set `NEXT_PUBLIC_SITE_URL` in Vercel.
- The `description` strings in `layout.tsx` and the project `summary` fields are
  mine, written from your resume. Rewrite them in your own voice if they don't
  sound like you.
