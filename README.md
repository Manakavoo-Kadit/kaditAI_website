# KADIT.ai Website

Marketing and illustrative showcase website for **KADIT.ai**, built with **Next.js 15 (App Router)**, **TypeScript**, **Tailwind CSS v4**, **Motion**, and **Paper Shaders**, exported statically for **Cloudflare Pages**.

- **Live site:** https://kaditai-website.pages.dev/
- **Frontend app:** `frontend/`
- **Documentation & audits:** `docs/`

## Local Setup

Requirements: **Node.js 20+** and **npm**.

```bash
cd frontend
npm install
npm run dev
```

Build the static export (`frontend/out/`):

```bash
cd frontend
npm run lint
npm run build
```

## Deployment (Cloudflare Pages)

Configure the Cloudflare Pages project connected to this repository:

- **Root directory:** `frontend`
- **Build command:** `npm run build`
- **Build output directory:** `out`
- **Environment variable:** `NODE_VERSION=20`
- **Optional contact endpoint:** `NEXT_PUBLIC_CONTACT_ENDPOINT` *(when connecting a form backend)*

Edge redirects (`/experience → /ai-in-action`) and security/cache headers live in `frontend/public/_redirects` and `frontend/public/_headers`.

## Local AI Design Skills (`.agents/`)

The `.agents/` directory is **gitignored** to keep this repository lightweight (~89k lines of third-party skill files and data). Production builds and Cloudflare Pages do **not** require it.

| Skill | What it does |
| --- | --- |
| **UI/UX Pro Max** (`ui-ux-pro-max-cli`) | Local design intelligence database (styles, typography, UX & accessibility rules) with a Python search script. |
| **Frontend Design** (`anthropics/skills`) | Design-direction guidance to avoid generic, templated "AI slop" layouts. |
| **Web Design Guidelines** (`vercel-labs/agent-skills`) | 100+ UI, accessibility, animation, typography, and interaction review rules. |

### How to restore them locally

```bash
# 1. UI/UX Pro Max (requires Python 3)
npm install -g ui-ux-pro-max-cli
uipro init --ai antigravity

# 2. Anthropic Frontend Design + Vercel Web Design Guidelines
npx skills add anthropics/skills --skill frontend-design -a antigravity -y
npx skills add vercel-labs/agent-skills --skill web-design-guidelines -a antigravity -y
```

Or restore the `skills`-CLI entries tracked in `skills-lock.json`:

```bash
npx skills install
```

See [docs/design-guidelines-audit.md](docs/design-guidelines-audit.md) for how these rules were applied to the site.

## Key Ignored Paths

- `node_modules/`, `frontend/node_modules/` — npm dependencies.
- `.next/`, `out/`, `build/`, `dist/`, `*.tsbuildinfo` — Next.js and TypeScript build outputs/caches.
- `.agents/` — local AI design skill packs (restore using the commands above).
- `__pycache__/`, `*.pyc` — Python bytecode created by `ui-ux-pro-max` scripts.
- `.wrangler/`, `.open-next/` — local Cloudflare tooling caches.
- `.env*` *(except `.env.example`)* — local environment variables and secrets.
