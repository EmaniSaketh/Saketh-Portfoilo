# SakethFilms — video editor portfolio

A dark, cinematic one-page portfolio for a freelance video editor: title screen,
scroll-in portrait, filterable work grid with an in-page video lightbox, services,
a "start a project" panel and contact. The project brief lives on its own page
(`/brief`) with a service-first, two-step builder. Next.js 16 (App Router) +
Tailwind CSS 4, no animation libraries.

## Run it

```bash
cd portfolio
npm install      # first time only
npm run dev      # http://localhost:3000
```

```bash
npm run build && npm start   # production build locally
```

## Edit the content

Everything lives in one file:

```
src/content/films.ts
```

- `hero` — the opening screen
- `about` — portrait path, bio, quick facts
- `featured` + `films` — the work grid
- `services` — the five service cards
- `tools` — the toolkit list (name, monogram, level, optional logo)
- `quote` — timeline chips used by the brief builder
- `email`, `phone`, `socials` — contact links

See `FILMS-PLACEHOLDERS.md` for everything still standing in, plus hosting advice
for the videos.

### Video fields

| Field | What it is | Example |
| --- | --- | --- |
| `video` | File in `public/video/` (MP4, H.264 + AAC) | `"/video/reel.mp4"` |
| `external` | YouTube, Vimeo or Instagram link | `"https://youtu.be/…"` |
| `thumb` | Poster in `public/images/` | `"/images/brand-reel.jpg"` |

A YouTube link gets its thumbnail automatically. A Vimeo link needs a `thumb`.
Instagram can't be embedded, so those cards open in a new tab. Add
`vertical: true` for 9:16 shorts, and `more` to link the other parts of a
series. With both `video` and `external` empty, the card still opens and shows
an "In the edit" placeholder.

## Structure

```
src/
  app/
    layout.tsx            fonts, metadata
    page.tsx              the single page
    brief/page.tsx        project brief builder page
    thanks/page.tsx       "thank you" confirmation after sending a brief
    not-found.tsx         404
    globals.css           palette, grain, poster sheen, reveals
  components/films/
    header.tsx            sticky bar, scrub progress, timecode, mobile menu
    title-screen.tsx      "CUT TO THE GOOD PART."
    about.tsx             portrait pop-in + bio
    work.tsx              featured film, filters, cards, video lightbox
    services.tsx          five service cards
    tools.tsx             toolkit list with levels
    start-brief.tsx       "one stop" teaser + round start button
    brief-studio.tsx      service picker, other-services panel, live brief
    contact.tsx           CTA, socials, footer
  components/reveal.tsx   scroll-in wrapper (shared)
```

## The brief builder

`/brief` is a two-stage flow: pick **video editing** or **video shoots**, or open
**Other services** for content writing, reels editing, graphic design, thumbnails,
long/short form video and a free-text “other” request. The second stage collects
timeline, project details, references and notes, then builds a live brief that can
be copied or emailed. The service cards and their fields live in
`src/components/films/brief-studio.tsx`.

## The old ML portfolio

The previous speech/ML pages (`/projects`, `/work/[slug]`, `/experience/[slug]`)
are still in `src/app` and `src/components`, but `next.config.ts` redirects them
to `/#work`, so they are not reachable or linked. `src/content/site.ts` and
`PLACEHOLDERS.md` still describe them if you want to restore that site later.

## Deploy

Live now: **https://sakethfilms.vercel.app**

The folder is linked to the Vercel project `emanisakeths-projects/portfolio`.
To publish an update:

```bash
cd portfolio
npx vercel --prod --yes
```

For automatic deploys on every Git push (recommended long-term), see
`DEPLOY.md` — it covers connecting GitHub, setting the canonical URL and adding
a custom domain.
