# LATER — Architecture Foundation

**Phase:** Project foundation & standards (no feature logic yet)
**Read this as:** the contract every teammate builds on top of. Nothing here is a feature — it's the scaffolding, the tokens, and the rules of the road.

---

## 1. Folder Structure

```
later/
├── public/
│   └── favicon.svg, robots.txt
├── src/
│   ├── app/                        # App shell: providers, router mount, global error boundary
│   │   ├── App.tsx
│   │   ├── AppProviders.tsx        # composes QueryClientProvider, ThemeProvider, etc.
│   │   └── router.tsx              # route table (lazy-loaded)
│   │
│   ├── routes/                     # one file per route, thin — imports a page from features/
│   │   ├── HomeRoute.tsx
│   │   ├── ExploreRoute.tsx
│   │   ├── GameDetailRoute.tsx
│   │   ├── LibraryRoute.tsx
│   │   ├── LoginRoute.tsx
│   │   ├── RegisterRoute.tsx
│   │   ├── ProfileRoute.tsx
│   │   └── NotFoundRoute.tsx
│   │
│   ├── features/                   # feature-first: everything a feature owns lives together
│   │   ├── home/
│   │   │   ├── components/         # feature-only components (not reused elsewhere)
│   │   │   ├── HomePage.tsx
│   │   │   └── index.ts            # public API of the feature (barrel export)
│   │   ├── explore/
│   │   │   ├── components/
│   │   │   ├── hooks/              # useGameFilters, useInfiniteGames, etc.
│   │   │   ├── ExplorePage.tsx
│   │   │   └── index.ts
│   │   ├── game-detail/
│   │   ├── library/
│   │   ├── auth/
│   │   │   ├── components/
│   │   │   ├── hooks/              # useSession, useAuthForm
│   │   │   ├── LoginPage.tsx
│   │   │   ├── RegisterPage.tsx
│   │   │   └── index.ts
│   │   └── profile/
│   │
│   ├── components/                 # TRUE cross-feature reusable UI (no business logic)
│   │   ├── ui/                     # atoms: Button, Badge, Input, Dropdown, Skeleton...
│   │   ├── layout/                 # Navbar, Footer, PageContainer, AuthShell
│   │   └── shared/                 # molecules used by 2+ features: GameCard, SectionHeader
│   │
│   ├── hooks/                      # cross-feature hooks: useDebounce, useMediaQuery, useTheme
│   ├── services/                   # one file per external concern, thin wrappers only
│   │   ├── rawg/                   # RAWG API service (games, genres, platforms, screenshots)
│   │   ├── supabase/                # auth client, session helpers
│   │   └── translation/            # i18n/translation service (bonus feature)
│   │
│   ├── api/
│   │   ├── axiosClient.ts          # base Axios instance + interceptors
│   │   └── queryKeys.ts            # centralized React Query key factory
│   │
│   ├── store/                      # Zustand slices — client/UI state only, not server data
│   │   ├── useLibraryStore.ts
│   │   ├── useUiStore.ts           # theme, language, sidebar/drawer open state
│   │   └── index.ts
│   │
│   ├── types/                      # shared TS types/interfaces (Game, Genre, Platform, User)
│   ├── utils/                      # pure helper functions (formatDate, slugify, clamp...)
│   ├── constants/                  # route paths, breakpoints, query keys enums, config values
│   ├── config/                     # env parsing/validation, feature flags
│   ├── providers/                  # ThemeProvider, AuthProvider, QueryProvider (implementation)
│   ├── styles/                     # global.css, tailwind entry, design-token CSS variables
│   ├── assets/                     # local images/icons not from a package
│   ├── lib/                        # thin third-party glue (e.g. cn() classnames helper, zod schemas base)
│   └── main.tsx
│
├── .env.example
├── .eslintrc.cjs
├── .prettierrc
├── .husky/
├── tailwind.config.ts
├── tsconfig.json
├── vite.config.ts
└── package.json
```

### Why feature-first over type-first?

**Alternatives considered:**

| Approach | Description |
|---|---|
| Type-first (classic) | `components/`, `pages/`, `hooks/`, `services/` all flat at root, mixed across features |
| Feature-first (chosen) | Each feature folder owns its components/hooks/logic; only *truly shared* things live at the root `components/`, `hooks/` |
| Domain-driven / hexagonal | Full separation of domain/application/infrastructure layers — powerful but heavy for a 3-person, few-week lab project |

**Why feature-first wins here:**
- **Team of 3, working in parallel.** Your division of work is already feature-based (Teammate 1 = Explore, Teammate 2 = Auth+Backlog, Sama = Game Detail). Feature-first folders map 1:1 to git-blame ownership — fewer merge conflicts, because nobody's editing the same flat `components/` folder for unrelated features.
- **Deletability.** If a feature is cut or rebuilt, you delete one folder. Type-first spreads a feature's files across four different top-level folders, so removal/refactor means hunting.
- **Cognitive load.** New contributor asks "where's the Library code?" → `features/library/`. Done.

**Trade-off honestly stated:** feature-first can tempt duplication (two features each build their own `GameCard`). We mitigate this with a clear rule: **if 2+ features need a component, it's promoted to `components/shared/`** — not left duplicated. `GameCard` starts there from day one since we already know it's needed by Explore, Library, and Game Detail.

Domain-driven/hexagonal was rejected as over-engineering for this project size — that structure earns its cost on large, long-lived enterprise codebases with multiple bounded contexts, not a several-week academic lab app with one API and one Postgres-backed auth provider.

---

## 2. Design Tokens

Since we don't have exported Figma Styles, tokens are **hand-derived from the visual analysis in the previous phase**, but — critically — wired through **one indirection layer** (CSS custom properties) so replacing a value later is a one-line change, not a find-and-replace across components.

### 2.1 Token architecture: CSS variables → Tailwind config, not Tailwind literals

**Alternatives considered:**

| Approach | Trade-off |
|---|---|
| Hardcode hex values directly in Tailwind classes (`bg-black dark:bg-white`) | Fast to write, but "inverted primary button" logic (see previous phase, §2.1) gets duplicated across every component that uses it. Rename/rebrand later = find-and-replace across the whole codebase. |
| Tailwind theme extension with static hex values | Better — one source of truth in `tailwind.config.ts`. But switching themes still needs Tailwind's `dark:` variant sprinkled everywhere, and doesn't support runtime theme values coming from anywhere other than the `class` on `<html>`. |
| **CSS custom properties as the token layer, consumed by Tailwind (chosen)** | Tokens live in `styles/tokens.css` as `--bg-base`, `--text-primary`, etc., redefined inside `.dark`. Tailwind config just points `colors.bg.base` → `var(--bg-base)`. Components never see a raw hex value or a `dark:` prefix for color — they just use `bg-bg-base`, and the CSS variable resolves per theme automatically. |

**Why this is the best fit:** it directly encodes the design finding that primary actions *invert* per theme — that inversion becomes a **token value change**, not a component-level conditional. It also means "replace values later if official Figma styles arrive" (your instruction) is literally editing one CSS file, not touching component code.

```css
/* src/styles/tokens.css */
:root {
  --bg-base: #FAFAFA;
  --bg-surface: #FFFFFF;
  --text-primary: #111111;
  --text-secondary: #8A8A8E;
  --border-subtle: #E7E7E7;
  --action-primary-bg: #111111;
  --action-primary-text: #FFFFFF;
  --danger: #F14A4A;
  --warning-amber: #F9E340;
  --footer-bg: #131416;         /* fixed dark regardless of theme, per Figma finding */

  --radius-sm: 8px;
  --radius-md: 12px;
  --radius-pill: 999px;

  --space-1: 8px;  --space-2: 16px; --space-3: 24px;
  --space-4: 32px; --space-5: 48px; --space-6: 64px; --space-7: 96px;
}

.dark {
  --bg-base: #131416;
  --bg-surface: #1C1E22;
  --text-primary: #FFFFFF;
  --text-secondary: #9CA0A6;
  --border-subtle: #2A2C31;
  --action-primary-bg: #FFFFFF;
  --action-primary-text: #111111;
  /* --danger, --warning-amber, --footer-bg intentionally unchanged (semantic + always-dark) */
}
```

`tailwind.config.ts` then maps `colors.bg.base` etc. to `var(--bg-base)` — Tailwind utility classes stay ergonomic (`bg-bg-base text-text-primary`) while the actual value resolution happens in CSS, which is also what makes **dark mode a zero-JS-logic CSS toggle** (just add/remove a `.dark` class on `<html>`, driven by Zustand `useUiStore`, not per-component conditionals).

### 2.2 Typography tokens

Same indirection principle — font tokens as CSS variables, so swapping the actual font files later (once real Figma type styles are confirmed) doesn't touch component code:

```css
--font-display: 'Bungee', system-ui, sans-serif;   /* placeholder pending real Figma font */
--font-body: 'Quicksand', system-ui, sans-serif;   /* placeholder pending real Figma font */

--text-display-hero: 96px;
--text-display-h2: 40px;
--text-heading-lg: 28px;
--text-heading-md: 20px;
--text-body-md: 16px;
--text-body-sm: 14px;
--text-label-sm: 12px;
```

Both are flagged with a `// TODO(design): confirm against real Figma text styles` comment at the source so nobody mistakes an educated guess for a locked spec.

### 2.3 Breakpoints

Per your instruction, we're defining five tiers ourselves since no responsive frames exist. This follows Tailwind's own convention (so we don't fight the framework) extended with a `2xl`/large-desktop tier:

| Token | Min-width | Maps to |
|---|---|---|
| `mobile` (base, no prefix) | 0px | Phones |
| `sm` | 640px | Large phones / small tablets (portrait) |
| `md` | 768px | Tablet |
| `lg` | 1024px | Laptop |
| `xl` | 1280px | Desktop (matches Figma's ~1512px canvas at safe margins) |
| `2xl` | 1536px | Large desktop / wide monitors |

**Why Tailwind's default scale rather than inventing custom breakpoint values:** consistency with every Tailwind doc, plugin, and shadcn/ui component you'll pull in — fighting the default scale creates friction with every third-party Tailwind snippet the team copies in under deadline pressure. The one addition is treating `lg`→`xl` as our "laptop→desktop" line, since the Figma canvas (1512px) sits right at that boundary.

**Responsive strategy per component category** (documented once here so nobody re-derives it per feature):
- **Card grids:** `grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4`
- **Explore sidebar:** persistent column at `lg:` and up; becomes a slide-over drawer (Radix/shadcn `Sheet`) below `lg`
- **Navbar:** full horizontal links at `md:` and up; hamburger + slide-out menu below `md`
- **Auth split panel:** side-by-side at `lg:` and up; image panel collapses to a top banner (reduced height) below `lg`
- **Hero wordmark:** fluid type via `clamp()` rather than fixed breakpoint jumps, since a stepped jump on a 120px display font looks broken mid-resize

### 2.4 Shadows

Per the flat, low-elevation design language observed, we define exactly two shadow tokens — resting state stays borderless/flat, hover gets a soft lift:

```css
--shadow-none: none;
--shadow-hover: 0 4px 16px rgba(0,0,0,0.08); /* light */
/* dark mode hover uses a lighter border-glow instead of a shadow, since shadows don't read on near-black */
```

---

## 3. Application Architecture

### 3.1 Layering model

```
┌─────────────────────────────────────────┐
│  routes/            (routing glue)       │
├─────────────────────────────────────────┤
│  features/*         (pages + feature UI) │
├─────────────────────────────────────────┤
│  components/        (shared presentational)│
├─────────────────────────────────────────┤
│  hooks/ + store/     (state orchestration)│
├─────────────────────────────────────────┤
│  services/ + api/    (data access)       │
└─────────────────────────────────────────┘
```

Dependency direction is **one-way, top to bottom**: a feature page can import from `components/`, `hooks/`, `services/`; a `component/ui` atom must never import from `features/`. This is the practical expression of your SOLID/DRY instruction — specifically **Dependency Inversion**: low-level building blocks (buttons, cards) don't know about high-level features that consume them.

**Alternative considered:** a strict Clean Architecture with explicit `domain/`, `application/`, `infrastructure/` folders (the same pattern used in your FoundIt backend). **Rejected for the frontend** — Clean Architecture earns its cost when business rules are complex and need to be UI-framework-independent (which is why it's right for FoundIt's .NET backend). A frontend SPA's "business logic" is mostly *server state synchronization and UI state*, which React Query + Zustand already model cleanly. Layering a full Clean Architecture on top would mean wrapping React Query — itself already a well-designed data layer — in another abstraction for no real gain, at real velocity cost for a small team on a deadline.

### 3.2 Composition root

`AppProviders.tsx` is the single place all context providers nest, in a fixed, documented order (outermost → innermost): `ErrorBoundary → QueryClientProvider → ThemeProvider (reads useUiStore) → RouterProvider`. Keeping this in one file means nobody has to go hunting through `main.tsx` to understand what wraps what, and adding a new provider later (e.g. an i18n provider for the RTL bonus feature) is a one-line addition in one known location.

---

## 4. Routing Structure

**Library:** React Router (already in your stack) — v6 data-router style (`createBrowserRouter`), not the older `<Routes>` JSX-nesting style.

**Why the data-router API over classic `<Routes>`/`<Route>` JSX nesting:**

| | Classic JSX routing | Data router (chosen) |
|---|---|---|
| Route definition | Scattered across nested `<Route>` JSX | Centralized route object array — easier to review as a "sitemap" in one file |
| Code splitting | Manual `React.lazy` + `<Suspense>` wrapping per route | Native `lazy()` route property, built for this exact use case |
| Data loading | Component-driven (fetch in `useEffect` or React Query in the page) | Supports `loader`s if we want them later, without a rewrite — we're not required to use loaders now (React Query in-component is fine and keeps one data-fetching mental model), but the door stays open |

This directly satisfies your **"lazy-loaded routes" priority-1 bonus feature** — it's built into the router API rather than bolted on per page.

### 4.1 Route table

| Path | Route | Auth | Notes |
|---|---|---|---|
| `/` | HomeRoute | Public | |
| `/explore` | ExploreRoute | Public | Query params drive filters/sort/page (shareable/bookmarkable URLs) |
| `/games/:id` | GameDetailRoute | Public | |
| `/library` | LibraryRoute | **Protected** | Redirects to `/login` if unauthenticated |
| `/login` | LoginRoute | Public-only | Redirects to `/` if already authenticated |
| `/register` | RegisterRoute | Public-only | |
| `/profile` | ProfileRoute | **Protected** | New page per your approval — see §4.3 |
| `*` | NotFoundRoute | Public | |

### 4.2 Protected routes

A `RequireAuth` wrapper component reads session state (from the `auth` feature's hook, itself backed by Supabase) and either renders `<Outlet />` or redirects to `/login`, preserving the attempted URL via `state` so login can redirect back. This is a **layout route** in the data-router config, not a per-page `if` check — meaning auth-gating is declared once in the route table, not repeated inside every protected page component. That's the DRY principle applied directly to routing.

### 4.3 Profile/Settings page — scope for this phase

Per your approval, `/profile` is now a real route. Content-wise (to build in the feature phase, not now): avatar + name/email (read from Supabase user), a theme-preference control (wired to `useUiStore`, already needed for the dark-mode toggle — this page just gives it a persistent home beyond the navbar icon), a language control (same pattern, future-ready for the i18n bonus feature), and a Logout action (calls the auth service's sign-out). Visually: reuses `AuthShell`-adjacent styling (same card/surface tokens) rather than inventing new chrome, keeping it consistent with Login/Register without literally reusing their split-image layout (a settings page doesn't need a full-bleed illustration panel).

### 4.4 Lazy loading strategy

Every route component is wrapped in `React.lazy()` at the route-table level, with one shared `<RouteSuspenseFallback />` (a themed skeleton/spinner) as the `Suspense` boundary — defined once in `router.tsx`, not per route, so adding a route never means remembering to re-add a fallback.

---

## 5. State Management Strategy

This is the decision matrix, stated once, that every future feature should check against rather than re-litigating state choice per component:

| State type | Tool | Why |
|---|---|---|
| **Server data** (games, genres, platforms, screenshots, user's saved games from backend) | **React Query** | This is data that lives on a server, can go stale, needs caching/retry/dedupe. React Query is purpose-built for exactly this — reinventing it with Zustand + manual `useEffect` fetches means rebuilding caching, retries, and loading/error states by hand. |
| **Global client/UI state** (theme, language, sidebar/drawer open, view-mode grid vs list) | **Zustand** | Doesn't belong to the server, needs to be read/written from far-apart components (Navbar's theme icon + Profile page's theme control), and doesn't need React Query's server-cache machinery. |
| **Library membership (Backlog/Played)** | **Zustand, backed by Supabase-persisted mutations via React Query** | This is a hybrid: the *source of truth* is server data (needs React Query for fetching the initial list + `useMutation` for add/remove/mark-played), but we also keep a **thin Zustand slice for optimistic local counts** (the `Backlog (15)` pill needs to update instantly on click, before the server round-trip resolves). Concretely: `useMutation`'s `onMutate` optimistic-update callback writes into the same React Query cache (not a separate Zustand copy) — see §5.1, this avoids a two-sources-of-truth bug class. |
| **Local component state** (form input value before submit, a dropdown's open/closed) | **`useState`** | Simplest tool that fits — no reason to promote ephemeral, single-component state into a global store. |
| **Cross-tree state scoped to one feature only** (e.g. Explore's active filters, shared between `FilterSidebar` and `ExploreGrid` but nowhere else) | **Local Context within the feature, or lifted `useState` + prop drilling if the tree is shallow** | Zustand is global by default; a feature-scoped filter state doesn't need to leak into the global store and be visible to unrelated features. Context created and consumed entirely inside `features/explore/` keeps the blast radius contained. |
| **Form state** (Login, Register, Profile edit) | **React Hook Form + Zod** | Already in your stack — RHF avoids re-rendering the whole form per keystroke, Zod gives one schema shared between client validation and (if needed later) a shape check on API payloads. |

### 5.1 Why not put everything in Zustand (the tempting shortcut)

**Alternative considered and rejected:** using Zustand for server data too (fetch games into a Zustand store manually). This is a common shortcut, but it means hand-rolling: cache invalidation, request de-duping (two components requesting the same game shouldn't fire two network calls), retry-on-failure, background refetch, and stale-time logic — all of which React Query gives for free and which the project brief explicitly lists as requirements ("Caching strategy," "Retry strategy," "Loading strategy" under API Design). Using Zustand for this would mean re-implementing React Query, badly, inside Zustand.

### 5.2 Persistence

Zustand's `persist` middleware backs `useUiStore` (theme + language) to `localStorage` — these are pure client preferences with no server concept, so `localStorage` is the right tier, not Supabase. Library membership is **not** persisted client-side beyond React Query's in-memory cache — it's server data and Supabase is its persistence layer; duplicating it into `localStorage` would just create a stale-cache bug source.

---

## 6. API Layer Architecture

### 6.1 Axios instance & interceptors

One configured instance (`api/axiosClient.ts`), not `axios` imported ad hoc per file:

- **Request interceptor:** attaches the RAWG API key as a query param (from `config/env.ts`, itself validated at boot — see §7.3) for every RAWG call; attaches the Supabase auth token as a header for any authenticated backend call.
- **Response interceptor:** normalizes errors into one shared `ApiError` shape (`{ status, message, code }`) before they ever reach a component or a React Query `onError`, so every feature handles errors in one predictable format instead of each service inventing its own error object.
- **Retry:** handled at the React Query layer (`retry: 2` with exponential backoff for GET requests), not inside the Axios interceptor — keeping retry policy colocated with the query/mutation that owns the semantics of "is this safe to retry" (a GET is; a `POST /add-to-library` mutation gets `retry: false` to avoid double-inserts).

### 6.2 Service layer (thin, typed, one per external concern)

```
services/rawg/
├── rawgClient.ts        # axios instance pre-configured with RAWG base URL
├── games.service.ts      # getGames(params), getGameById(id), getSuggested(id)
├── genres.service.ts
├── platforms.service.ts
└── types.ts              # RawgGame, RawgGenre, etc. — raw API shapes
```

Each service function does exactly one thing: call an endpoint, return typed data. **No React Query code lives inside `services/`** — services are framework-agnostic (could be unit tested with zero React involved, could theoretically be reused in a React Native app later). React Query hooks live one layer up, inside each feature (`features/explore/hooks/useGames.ts` calls `games.service.ts` and wraps it in `useQuery`). This separation is the same Dependency Inversion principle from §3.1 applied to data-fetching specifically — features depend on services, services don't know features exist.

### 6.3 Response typing: raw API shape vs. domain shape

RAWG's raw response shape (`background_image`, `released`, snake_case fields) is **not** used directly in components. A thin mapper (`services/rawg/mappers.ts`) converts `RawgGame` → a clean internal `Game` type (camelCase, only the fields the app actually uses). **Why:** if RAWG changes a field name or we ever swap data providers, the blast radius is one mapper file, not every component that touches game data. This is a small amount of extra ceremony that pays for itself the first time an API shape surprises us mid-project.

### 6.4 Pagination, filtering, search, sorting

All four are modeled as **URL search params**, not component state, for Explore (`/explore?search=zelda&genre=action&platform=pc&sort=rating&page=2`). This makes filtered views bookmarkable/shareable — a small UX win for free — and gives React Query a natural, serializable query key (`['games', { search, genre, platform, sort, page }]`) with correct automatic cache invalidation per distinct filter combination, rather than us manually managing cache keys.

Library's Backlog/Played uses **cursor-based "Load More"** (per your intentional decision in §... previous phase) — implemented as `useInfiniteQuery`, which is the React Query primitive purpose-built for exactly this pattern, versus Explore's classic `useQuery` re-fetched per page number.

### 6.5 Loading, error, and empty states — architectural hook points

Every data-fetching hook returns the same three-state shape React Query already gives (`isLoading`, `isError`, `data`), and every feature page is expected to handle all three explicitly — this is a lint-enforced convention (see §7), not just a suggestion, since the previous phase flagged "no loading/error states in Figma" as a real gap. The generic `SkeletonCard` and a shared `ErrorState` component (in `components/shared/`) exist specifically so no feature reinvents its own spinner.

---

## 7. Project Foundation & Development Standards

### 7.1 TypeScript configuration

`strict: true` (all strict flags on: `noImplicitAny`, `strictNullChecks`, etc.) from day one. **Trade-off acknowledged:** strict mode is slower to write against initially (more type friction). **Why it's still the right call:** retrofitting strict mode onto a codebase after a few weeks of loose typing is far more painful than starting strict — and a team of engineers picking this project up later (per your framing of this as a multi-year-maintainable project) will thank us. Path aliases (`@/components`, `@/features`, `@/services`, etc.) are configured in both `tsconfig.json` and `vite.config.ts` together, since a mismatch between the two is one of the most common "works on my machine" bugs in Vite+TS projects.

### 7.2 ESLint + Prettier + Husky + lint-staged

- ESLint: `@typescript-eslint` recommended + `eslint-plugin-react-hooks` (catches stale-closure/dependency-array bugs, which matter a lot once React Query and Zustand hooks are everywhere) + `eslint-plugin-jsx-a11y` (enforces the accessibility findings from the previous phase — e.g. it will literally fail CI if an icon-only button ships without `aria-label`, turning a design recommendation into an enforced rule rather than a hope).
- Prettier: formatting only, zero style arguments — ESLint handles code-quality rules, Prettier handles whitespace/quotes/semicolons, no overlap between the two configs (a classic setup mistake is letting both fight over formatting rules).
- Husky + lint-staged: pre-commit hook runs lint+format only on staged files (fast, doesn't lint the whole repo every commit) and blocks the commit on failure. This is the practical enforcement mechanism for "atomic, clean commits" from your brief — bad formatting or an a11y violation simply cannot be committed.

### 7.3 Environment configuration

`.env.example` checked into git (never the real `.env`), listing every variable the app needs (`VITE_RAWG_API_KEY`, `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`). `config/env.ts` validates these **once, at boot**, with a small Zod schema — if a required env var is missing, the app fails fast with a clear console error at startup rather than failing obscurely deep inside a service call the first time someone hits Explore. This is a small addition that saves real onboarding time for two teammates who aren't the one who set up the `.env` originally.

### 7.4 Naming & file conventions

- Components: `PascalCase.tsx`, one component per file, file name matches export name.
- Hooks: `useCamelCase.ts`, always start with `use`.
- Services: `kebab-case.service.ts` or `camelCase.service.ts` (pick one — recommend `games.service.ts` style: domain noun + `.service.ts`) so services are visually distinct from components/hooks at a glance in a file tree.
- Barrel files (`index.ts`) only at feature-root level (`features/explore/index.ts`) to define that feature's public API — not scattered inside every subfolder, which tends to create circular-import risk in larger codebases.

### 7.5 Git workflow

Conventional Commits (`feat:`, `fix:`, `chore:`, `refactor:`) enforced via a commit-msg Husky hook — this gives you the "atomic commits" requirement from your brief with a machine-checkable definition of atomic, and as a side benefit makes writing your screencast/demo narration easier since the commit log itself tells the story of what was built when.

---

## 8. Summary: What This Buys the Team

- **Three people can work in parallel with minimal merge conflicts** (feature-first folders + centralized route table + one shared component layer with a clear promotion rule).
- **Design values live in one editable place** (CSS variable tokens), so when real Figma styles arrive, updating them doesn't touch a single component file.
- **The "gaps" flagged in the design-analysis phase** (loading/error/empty states, responsive behavior, Profile page) now have an explicit architectural home rather than being discovered mid-feature-build.
- **Every brief requirement that's normally easy to forget under deadline pressure** (caching, retry, atomic commits, accessibility, lazy-loaded routes) is wired into tooling/config rather than left as a good intention.

Next checkpoint, once you approve this: I'll scaffold the actual repo (package.json, configs, empty folder structure with placeholder files) — still no feature logic — so all three of you can `git clone` and start building your respective pages against a shared, working foundation.
