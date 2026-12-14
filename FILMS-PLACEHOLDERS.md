# SakethFilms — what's still open

Everything below is editable in one file: `src/content/films.ts`. Nothing here
is hidden — the site renders any missing video as a "Video coming soon" poster
rather than a broken player.

## 1. Portrait

1. Drop the photo at `public/images/portrait.jpg` (4:5 crop works best).
2. In `src/content/films.ts` → `about.portrait`, set:

```ts
portrait: "/images/portrait.jpg",
```

Until then the About section shows a placeholder frame (it still does the
scroll pop-in animation).

## 2. Films

Each entry takes up to three media fields:

| Field | What it is | Example |
| --- | --- | --- |
| `video` | A file in `public/video/` — MP4 (H.264 + AAC) | `"/video/reel.mp4"` |
| `external` | YouTube, Vimeo or Instagram link | `"https://youtu.be/dQw4w9WgXcQ"` |
| `thumb` | A still in `public/images/` | `"/images/brand-reel.jpg"` |

- YouTube and Vimeo links embed in the lightbox. A YouTube thumbnail is picked
  up automatically; Vimeo needs a `thumb`.
- Instagram links can't be embedded, so the card opens the reel in a new tab.
- `vertical: true` makes the lightbox open tall (9:16) for Shorts and reels.
- `more` lists the other cuts in a series; they appear as links under the player.
- If both `video` and `external` are set, the lightbox plays `external`.

Current entries:

| # | Title | Client | Source |
| --- | --- | --- | --- |
| — | HITAM USP series (featured) | HITAM | 5 YouTube videos |
| 1 | ST.one — event glimpse | Student Tribe | YouTube |
| 2 | HR Conclave 4.0 — teaser | HITAM | Instagram reel |
| 3 | HR Conclave 3.0 — testimonial 01 | HITAM | YouTube Short |
| 4 | HR Conclave 3.0 — testimonial 02 | HITAM | YouTube Short |
| 5 | Basheer Bob — reel 01 | Basheer Bob | YouTube Short |
| 6 | Basheer Bob — reel 02 | Basheer Bob | YouTube Short |

Still to add:

- **Showreel.** There isn't one on the site yet. When it's ready, either put an
  MP4 in `public/video/` and set `featured.video`, or point
  `featured.external` at a YouTube/Vimeo upload.
- **HR Conclave 3.0 full film.** The link supplied (`youtu.be/wxsBdBZQKIs`)
  currently returns "unavailable" on YouTube, so it isn't listed. Re-share it
  (or the correct ID) and it can replace the USP series as the featured card.

## 3. Contact details

Already set in `src/content/films.ts`:

- `email` — `sakethfilms@gmail.com`
- `phone` — `+91 87903 54566`
- `socials` — email, WhatsApp, Instagram and YouTube all point at the real
  accounts.

The brief builder's "Email it to me" button (on `/brief`) and the contact CTA
both use `site.email`, so changing it in one place updates every link.

## 4. Copy

- `hero.lede`, `about.paragraphs` and the film `blurb`s were written from what
  you shared. Rewrite them in your voice whenever you like.
- `services` is a 5-item list (editing, shoots, digital marketing, content,
  social). Cut or reword anything you don't actually offer.
- `about.facts` (tools, turnaround) — confirm these are true.
- `tools` lists the eight tools, their levels and logo paths. Logos live in
  `public/images/tools/`; drop a replacement there and update `logo` if you
  swap an icon.
- Film years were left off except on the featured card, since the upload dates
  weren't specified.

## 5. Metadata / domain

`SITE_URL` in `src/app/layout.tsx` falls back to
`https://sakethfilms.vercel.app`. Set `NEXT_PUBLIC_SITE_URL` in Vercel when the
real domain exists.

## 6. Video hosting — the short version

**Self-hosted MP4** (best for the showreel and short loops):

- Full control: no platform branding, no suggested videos, starts instantly.
- Costs bandwidth. Keep a reel under ~20–30 MB (1080p, ~8–12 Mbps).
- Encode H.264 + AAC so Safari and Android both play it.

**YouTube/Vimeo link** (best for full projects):

- Free, adaptive streaming, works on every device, no bandwidth bill.
- YouTube adds its logo and "watch next" suggestions; Vimeo looks cleaner.
- The modal uses `youtube-nocookie.com`, so no cookies until playback.

**Recommended mix:** a compressed MP4 showreel hosted with the site, plus
YouTube/Vimeo links for the full pieces. The grid supports both at once.
