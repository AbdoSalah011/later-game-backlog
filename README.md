# LATER — Game Discovery & Backlog

> Discover games, save them for later, and keep a log of what you've actually played.

Built for ITI Menofya | PD&BI46 — React Project.

---

## Tech Stack

React 18 · Vite · TypeScript · React Router 6 · Tailwind CSS · Zustand · TanStack Query · Axios · React Hook Form · Zod · Supabase Auth · RAWG API · Framer Motion · Lucide Icons

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

```bash
cp .env.example .env
```

Fill in:

| Variable | Where to get it |
|---|---|
| `VITE_RAWG_API_KEY` | Free key at [rawg.io/apidocs](https://rawg.io/apidocs) |
| `VITE_SUPABASE_URL` | Your Supabase project → Settings → API |
| `VITE_SUPABASE_ANON_KEY` | Same page, "anon public" key |

### 3. Set up the database

In your Supabase project's SQL Editor, run [`supabase/schema.sql`](./supabase/schema.sql). This creates the `library_entries` table (Backlog/Played) with row-level security so each user only ever sees their own data.

If you want Google sign-in (the "Continue with Google" button), enable the Google provider under Supabase → Authentication → Providers, and add your OAuth credentials there.

### 4. Run the dev server

```bash
npm run dev
```

Visit `http://localhost:5173`.

### 5. Build for production

```bash
npm run build
npm run preview   # sanity-check the production build locally
```

## Available Scripts

| Script | What it does |
|---|---|
| `npm run dev` | Start the Vite dev server |
| `npm run build` | Type-check, then build for production into `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | ESLint (zero warnings allowed) |
| `npm run lint:fix` | ESLint with auto-fix |
| `npm run format` | Prettier — write |
| `npm run format:check` | Prettier — check only (used in CI) |
| `npm run typecheck` | TypeScript, no emit |

## Project Architecture

Full rationale for every architectural decision (why feature-first folders, why React Query + Zustand split this way, why the data-router API, etc.) lives in [`docs/ARCHITECTURE.md`](./docs/ARCHITECTURE.md) — that document was the approved plan this codebase was built from.

**Quick orientation:**

```
src/
├── app/            # composition root, router, root layout
├── routes/         # thin per-route files (lazy-loaded)
├── features/       # one folder per feature: home, explore, game-detail, library, auth, profile
├── components/     # cross-feature reusable UI (ui/ atoms, layout/, shared/ molecules)
├── services/       # RAWG, Supabase auth, library, translation — framework-agnostic data access
├── store/          # Zustand: useUiStore (theme/language/view-mode), useAuthStore (session)
├── api/            # Axios instance + interceptors
├── providers/      # QueryProvider, ThemeProvider, AuthProvider, ErrorBoundary
├── styles/         # tokens.css (design tokens as CSS variables) + global.css
└── types/          # domain types (Game, LibraryEntry, AppUser, ...)
```

## Design Tokens

All colors, spacing, radius, and shadows are CSS custom properties in [`src/styles/tokens.css`](./src/styles/tokens.css), consumed by `tailwind.config.ts`. **These values were hand-derived from a visual read of the Figma export** (no official Figma Text/Color Styles were available at build time). If you get access to the real Figma Styles later, update `tokens.css` only — no component code needs to change, since components only ever reference semantic Tailwind classes like `bg-bg-base` or `text-text-primary`, never raw hex values.

The one token worth understanding before touching any button: `--action-primary-bg` / `--action-primary-text` **invert** between light and dark mode (black-on-light, white-on-dark) — this is a deliberate finding from the design analysis, not a bug.

## Known Limitations / Follow-ups

- **Fonts**: `--font-display` / `--font-body` reference "Bungee" and "Quicksand" (the closest visual match found during design analysis) but currently fall back to `system-ui`, since no font files are bundled. Add real font files or a `fontsource` package once confirmed against the actual Figma type styles.
- **Auth illustration panels**: the Login/Register split-screen uses a generated CSS gradient rather than the bespoke pixel-art illustration from Figma, since we don't have export rights to that raster asset. Swap in the real image via `AuthShell`'s `variant` prop whenever it's available.
- **Library pagination**: `getLibraryEntries` currently fetches a user's full Backlog/Played list from Supabase and paginates client-side before hydrating each game from RAWG. This is simple and correct at the data volumes a personal backlog realistically reaches, but if this app ever needs to scale to very large per-user libraries, move the slicing into the Supabase query (`.range()`) instead.
- **Translation (bonus feature)**: uses LibreTranslate's public instance, which is rate-limited and fails soft (falls back to the original English text) rather than breaking the page. For production use, self-host LibreTranslate or swap in a paid translation API in `src/services/translation/translation.service.ts`.
- **RTL layout**: the language toggle and Zustand state exist and persist, but full RTL mirroring of layout (the bonus feature's third priority) is not yet wired to `dir="rtl"` on `<html>` — this is the natural next step once Arabic content strings exist to actually test it against.

## Deployment

This project is pre-configured for **Vercel** (`vercel.json` handles SPA routing rewrites so client-side routes don't 404 on refresh):

1. Push this repo to GitHub.
2. Import it in Vercel.
3. Add the three environment variables from `.env.example` in the Vercel project settings.
4. Deploy — Vercel auto-detects the Vite framework and uses `npm run build`.

For any other static host (Netlify, Cloudflare Pages, GitHub Pages with a catch-all rewrite), the only requirement is the same SPA fallback: unknown paths must serve `index.html` so React Router can take over client-side.

## License

Built as an educational project for ITI Menofya | PD&BI46.
