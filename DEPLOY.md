# Deploying SakethFilms

The site is a standard Next.js 16 app. It needs no database, API keys or
environment variables to run — just Node 20.9+ (Vercel uses Node 22+ by default).

The repo is initialised and committed on `main`, inside `portfolio/`.

## Live deployment

- **Production URL:** <https://sakethfilms.vercel.app>
- **Vercel project:** `emanisakeths-projects/portfolio`
- The folder is already linked (`.vercel/project.json`) and Vercel
  Authentication is off. The canonical URL lives in `src/app/layout.tsx`
  (`SITE_URL`), which falls back to `https://sakethfilms.vercel.app`, so no
  `NEXT_PUBLIC_SITE_URL` variable is needed.
- Old long link (`portfolio-phi-amber-95ioox64nz.vercel.app`) still resolves to
  the same deployment; `sakethfilms.vercel.app` is the one to share.
- **Publish an update:**

```bash
cd portfolio
npx vercel --prod --yes
```

This machine is signed in to Vercel as `emanisaketh`. On a new machine, run
`npx vercel login` first.

Git is **not** connected to Vercel yet, so a `git push` will not deploy until
you import the repo (Option B below).

## Option A — temporary deploy, no account needed

Useful only for a quick share from a machine that isn't signed in:

```bash
npx vercel deploy --temporary --yes
```

It prints a live URL plus a **claim link**. Open the claim link while signed in
to Vercel to keep the project. Don't share the claim link. Unclaimed temporary
deployments expire.

## Option B — GitHub + Vercel (recommended for updates)

This is the setup that redeploys automatically every time you push.

### 1. Push the repo to GitHub

Create an empty repo on GitHub (no README, no .gitignore), then from
`portfolio/`:

```bash
git remote add origin https://github.com/<your-username>/<repo-name>.git
git push -u origin main
```

### 2. Import it in Vercel

1. Go to <https://vercel.com/new>.
2. Sign in with GitHub and import the repo.
3. Leave the defaults:
   - Framework preset: **Next.js**
   - Root directory: **./** (the repo root is already `portfolio/`)
   - Build command: **npm run build**
   - Install command: **npm install**
   - Node.js version: **22.x**
4. Click **Deploy**.

You can import into the existing `portfolio` project instead of creating a new
one: **Project → Settings → Git → Connect Git Repository**.

### 3. Set the canonical URL (optional but recommended)

In **Project → Settings → Environment Variables**:

```
NEXT_PUBLIC_SITE_URL = https://<project>.vercel.app
```

Use the real domain instead if you connect one. Then **Deployments → … →
Redeploy** so metadata and canonical links use the right host. It is already set
for the current project.

### 4. Custom domain

**Project → Settings → Domains → Add**, enter the domain, and point its DNS at
Vercel as instructed. HTTPS is automatic. Update `NEXT_PUBLIC_SITE_URL` to the
custom domain and redeploy.

## Option C — Vercel CLI, permanent

```bash
npx vercel login
npx vercel --prod
```

The first run links the folder to a Vercel project and asks for a project name.
After that, `npx vercel --prod` publishes an update.

## Updating the live site

- **GitHub setup:** commit and push; Vercel deploys automatically.
- **CLI setup:** run `npx vercel --prod --yes` after changes.
- Always run `npm run build` locally first if you want to catch errors before
  pushing.

## Notes

- Videos are YouTube/Instagram links, so the deployment stays tiny (~1 MB).
- The old ML pages still exist in the repo but redirect to `/#work` via
  `next.config.ts`; they need no extra setup.
- `.next/`, `node_modules/`, `.vercel/` and `.env*` are already git-ignored.
- Deployment Protection is disabled so the URL is publicly viewable. If it ever
  gets switched on: `npx vercel project protection disable portfolio --vercel-authentication -y`.

