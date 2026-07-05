# LATER — Design System Analysis & Frontend Implementation Plan

**Role:** Junior Product Designer + Frontend Architect review
**Status:** Analysis phase — no code yet, per your instruction. This is the checkpoint document for you to approve before we touch the repo.

---

## 1. What's actually in the Figma file

The PDF export contains **19 pages**, but it's not 19 unique screens — it's **7 unique screens, each designed twice** (once in Light mode, once in Dark mode), plus a cover page. Confirming this mattered because it tells us the dark-mode toggle in the header (the moon icon) is a first-class, fully-specified requirement, not an afterthought.

| # | Screen | Light | Dark |
|---|--------|-------|------|
| 1 | Cover / logo mark | — | — |
| 2 | Home (landing/marketing) | ✅ | ✅ |
| 3 | 404 | ✅ | ✅ |
| 4 | Explore / All Games | ✅ | ✅ |
| 5 | Library (Backlog + Played) | ✅ | ✅ |
| 6 | Login | ✅ | ✅ |
| 7 | Register | ✅ | ✅ |
| 8 | Game Detail | ✅ | ✅ |

This maps cleanly onto the project brief's page list (Discovery/Home, Detail, Backlog, Played, Login/Register, Profile-ish content folded into Library, 404).

---

## 2. Design System Extraction

### 2.1 Color Palette

The palette is deliberately **monochrome-first**: almost no "brand color" is used for UI chrome. Color is reserved for content (game covers) and semantic status (ratings, age badges). This is a strong, intentional design decision — it makes the game artwork the visual hero on every screen.

| Token | Light mode | Dark mode | Usage |
|---|---|---|---|
| `--bg-base` | `#FAFAFA` | `#131416` | Page background |
| `--bg-surface` | `#FFFFFF` | `#1C1E22` (elevated card) | Cards, inputs, panels |
| `--text-primary` | `#111111` | `#FFFFFF` | Headings, body |
| `--text-secondary` | `#8A8A8E` (gray) | `#9CA0A6` | Subtext, meta, nav inactive |
| `--border-subtle` | `#E7E7E7` | `#2A2C31` | Dividers, input borders |
| `--action-primary-bg` | `#111111` (black) | `#FFFFFF` (white) | Primary buttons (inverted per theme) |
| `--action-primary-text` | `#FFFFFF` | `#111111` | Text on primary button |
| `--danger` | Coral/Red (~`#F14A4A`) | same | "Remove", delete icon, 17+/mature badge |
| `--warning-amber` | `#F9E340` | same | Teen/13+ age badge |
| `--rating-star` | Gold/amber | same | Star rating icon |
| `--footer-bg` | `#131416` (always dark) | `#131416` | Footer is dark in **both** themes |

**Implication for implementation:** this is not "one accent color + neutrals" — it's a true dual-theme neutral system where the *only* job of `--action-primary` is to invert. Tailwind config should model this as semantic CSS variables (not hardcoded `bg-black`), or dark mode becomes a search-and-replace nightmare.

### 2.2 Typography Scale

Two distinct type families are in play:

- **Display face** — used only for the "LATER" wordmark, the "404", and big section headers ("How LATER works"). Bold, geometric, with a distinctive angular cut on the terminal of the "R"/"4" — reads like a chunky slab/display font (visually close to something like **Anton, Bungee, or a custom cut of a geometric sans**). This is a branding element, not a body font — it should NOT be used for paragraph or UI text.
- **Body/UI face** — a soft, rounded, humanist sans-serif for nav links, buttons, card titles, paragraphs (tagline "Discover games, save them for later" is a good sample). Visually close to **Poppins, Quicksand, or Comfortaa** territory — rounded terminals, friendly, high x-height.

Recommended scale (to formalize, since Figma text styles weren't exported as named styles I can read programmatically — **flag this as a question for you**: can you export/share the Figma text-style names directly, or should we lock in this scale as our spec?):

| Token | Size | Weight | Usage |
|---|---|---|---|
| `display-hero` | ~96–120px | 800 (display font) | "LATER" hero wordmark, 404 |
| `display-h2` | ~40px | 700 (display font) | "How LATER works", section titles |
| `heading-lg` | ~28px | 700 (body font) | "Library", "Explore", "All Games" |
| `heading-md` | ~20px | 600 | Card titles, "Welcome back" |
| `body-md` | ~16px | 400 | Paragraphs, descriptions |
| `body-sm` | ~14px | 400 | Meta text, tags, timestamps |
| `label-sm` | ~12–13px | 500 | Badges, pills |

### 2.3 Grid & Layout

- Desktop canvas: **1512px** wide frames (standard Figma desktop artboard) → maps to a **1440px max-width container** in practice with responsive breakpoints below it.
- Content is organized on what behaves like a **12-column grid** with generous outer gutters (~64–96px on desktop).
- Card grids: **4 columns** on desktop (Explore, Library, Genres in groups of 3, Related Games).
- Genres section specifically uses **3 columns × 2 rows**.

### 2.4 Spacing System

Consistent, generous vertical rhythm — sections are separated by large spacing blocks (looks like an **8px base unit** scaling up: 8 / 16 / 24 / 32 / 48 / 64 / 96px). Hero sections in particular use very large vertical padding (~120px+) which is core to the brand's confident, uncluttered feel. We should formalize this as a Tailwind spacing scale extension rather than eyeballing it per component.

### 2.5 Border Radius

- Cards & images: medium rounding (~12–16px equivalent — "soft card" style, not sharp, not pill).
- Buttons: two flavors observed — rectangular buttons with **small radius (~8px)** for primary actions (Login, Add to Library, Mark as Played), and **fully rounded pill toggles** for the Backlog/Played segmented control and filter chips.
- Badges (age rating, genre tags): **pill / fully rounded**.
- Avatar/logo mark: rounded-square "tag" shapes (see logo notes below).

### 2.6 Shadows / Elevation

Design is largely **flat** — very little to no drop shadow on cards in either theme; separation comes from background contrast (surface vs base) and spacing, not shadow. Dark mode reinforces this (shadows barely read on dark backgrounds anyway). We should keep elevation minimal: maybe a subtle 1px border + very soft shadow on hover only, not resting-state shadows.

### 2.7 Icons

Icon style is consistent **line icons**, thin stroke, geometric — compatible directly with **Lucide Icons** (already in your tech stack), which is good news: we likely don't need a custom icon set. Observed icons: translate ("文A"), moon (theme toggle), search, star (rating, filled), external-link arrow (on card corner — "view details"), trash (remove from library), eye/eye-off (password visibility), chevron-down (scroll cue), social icons (Instagram, X/Twitter, mail) in the footer, platform logos (PlayStation, Xbox, Nintendo, Steam — these are brand marks, not Lucide, so they'll need to be sourced as SVGs separately or via a game-platform icon pack).

### 2.8 Logo Mark

Four rounded-square "tag/bookmark" shapes arranged pinwheel-style, alternating filled/outline in a 2×2 grid, forming a subtle pinwheel/loading-icon impression. Reads as "tags waiting to be collected" — thematically on-brand for a backlog app. This should be built as a standalone SVG component (`<LaterMark />`), never as a raster export, so it can inherit `currentColor` for light/dark theme swaps.

---

## 3. Component Inventory

Reusable pieces identified across all 7 screens, in rough order of reuse frequency:

| Component | Appears on | Notes |
|---|---|---|
| `GameCard` | Home, Explore, Library, Detail (related) | **Highest-reuse component in the whole app.** Needs variant props: default / library (with Mark-as-Played + Remove) / compact. |
| `Navbar` | Every screen | Logo, nav links (Home/About/Explore/Library), translate icon, theme toggle, Login button / auth state |
| `Footer` | Every screen | Always dark regardless of theme — build as a theme-independent component |
| `Button` | Everywhere | Variants: primary (inverted-per-theme), secondary/outline (Google auth), danger (remove/delete) |
| `Badge` / `Pill` | Cards, tags, segmented control | Variants: rating-age (color-coded), genre-tag, count-pill (`Backlog (15)`) |
| `SegmentedControl` | Library (Backlog/Played), possibly grid/list toggle | Two-option pill switch |
| `AuthCard` (split layout) | Login, Register | Left illustration panel + right form panel, reusable shell |
| `FormField` (input + label) | Login, Register | Text/email/password variants, password has show/hide toggle |
| `FilterSidebar` | Explore | Collapsible groups (Platforms, Genres) with checkboxes + "Show All" |
| `SearchBar` | Home (hero), Explore | Icon-prefixed input |
| `SortDropdown` | Explore, Library | Simple select-style dropdown |
| `ViewToggle` (grid/list) | Explore, Library | Icon button pair |
| `Pagination` | Explore | Prev / numbered / Next |
| `StarRating` | GameCard, Detail | Icon + numeric value |
| `PlatformIcons` | GameCard, Detail | Row of small brand icons |
| `GameGallery` | Detail | Main image + thumbnail strip (some thumbnails are video, play-icon overlay) |
| `InfoRow` | Detail | Label/value pairs (Release, Developer, Publisher) |
| `TagList` | Detail | Wrapped pill list |
| `SectionHeader` | Home, Explore, Library | Title + optional "See All →" link |
| `HowItWorksStep` | Home | Icon + title + description, repeated 3x |
| `GenreTile` | Home | Image + label overlay card |
| `EmptyState` | Library (when Backlog/Played empty — **not in Figma, needs designing**, see gap list) | |
| `ThemeToggle` | Navbar | Moon/sun icon switch |
| `LanguageToggle` | Navbar | "文A" icon — ties to your bonus i18n feature |

---

## 4. Layout Hierarchy (per screen)

**Home:** Navbar → Hero (wordmark + tagline + peek row of covers) → Platform strip → Featured (3 cards) → "How LATER works" (dark band, 3 steps) → Genres (3×2 grid) → About (copy + CTA) → Library preview widget → Feedback CTA (dark band) → Footer

**Explore:** Navbar → [Sidebar: Platforms filter, Genres filter] + [Main: heading, search, sort/view controls, result count, 4-col card grid, pagination] → Footer

**Library:** Navbar → Heading + sort/view controls → Backlog/Played segmented control (with counts) → 4-col card grid (library-variant cards) → Load More → Footer

**Game Detail:** Navbar → Back link → Title/meta → [Hero image + thumbnail strip] + [Add to Library button, Gallery grid] → About paragraph → Platforms/Release/Developer/Publisher → Tags → Website link → "You Might Also Like" (4-card row) → Footer

**Login / Register:** Navbar → Split panel (illustration | form) → Footer

**404:** Navbar → Big "404" over faded character collage → message → "Take Me Back" button

---

## 5. Reusable UI Patterns Worth Naming

1. **Inverted primary action** — button color literally flips with theme (black-on-light, white-on-dark). This must be a single semantic token, not two hardcoded classes, or every button risks drifting between light/dark implementations.
2. **Card-with-overlay-action** pattern — cover image with a small action affordance in the corner (external-link on Explore, save icon elsewhere) — consistent hit-target size needed.
3. **Split-auth-shell** — Login and Register share one shell (image left, form right); build once, pass children/fields.
4. **Segmented count-pill** (`Backlog (15)` / `Played (5)`) — reused wherever a list has a live-updating count, which maps directly to your Zustand store shape.
5. **Dark-band section** — full-bleed dark section used *inside the light-mode page* for emphasis (How It Works, feedback CTA). Note this is independent of the global theme toggle — it's a fixed-dark section even on the light theme. Worth flagging so we don't accidentally wire it to the theme state.

---

## 6. Responsive Behavior

The Figma only specifies **desktop** frames (1512px). No tablet/mobile frames were included in this export. This is a real gap (see below) — we'll need to define breakpoint behavior ourselves, following the existing visual language:

- Card grids: 4 col (desktop) → 2 col (tablet, ~768px) → 1 col (mobile, ~480px)
- Explore sidebar: becomes a collapsible drawer/filter-sheet on mobile rather than a persistent left column
- Navbar: hamburger menu below ~768px
- Auth split-panel: image panel likely drops or becomes a top banner on mobile (stacked, not side-by-side)
- Hero wordmark: needs a fluid clamp() type scale — that huge display size won't survive on a 375px viewport as-is

**I'd flag this back to you as a decision point** rather than silently inventing it: do you want me to design the responsive rules to match this visual language (my recommendation, since it's low-risk and keeps momentum), or do you want to get a mobile Figma frame first?

---

## 7. Animation Opportunities

Nothing in the static Figma implies motion, but here's where Framer Motion earns its place in the stack without fighting the design:

- Card hover: subtle lift/scale (1.02) + cover image slight zoom — reinforces the "flat but tactile" card style
- Theme toggle: smooth cross-fade of color tokens (not a jarring flash)
- Route transitions: fade/slide between Explore ↔ Detail
- Library tab switch (Backlog/Played): crossfade grid contents, animate the count-pill
- "Add to Library" / "Mark as Played": micro-confirmation (button briefly shows a checkmark state) rather than an instant silent state change — improves perceived feedback for an action with no page reload
- Skeleton loading pulses for the card grid (RAWG API fetch latency will be very visible)
- Scroll-cue chevron on Home hero: gentle bounce loop

---

## 8. Accessibility Improvements to Bake In

The Figma is clean but, like most visual-only designs, doesn't show non-visual states. Flagging what needs explicit attention:

- **Icon-only buttons** (theme toggle, translate, trash, search) all need `aria-label`s — none of this is visible in a static mock but is mandatory for a real build
- **Color-only meaning risk:** age-rating badges (red vs amber vs gray) and the danger "remove" icon rely on hue. Add a text label or icon shape difference so color-blind users aren't dependent on hue alone (e.g., icon differs, not just color, for destructive actions)
- **Contrast check needed** on `--text-secondary` gray-on-`#FAFAFA` and gray-on-`#131416` — the muted gray used for meta text is borderline; we should verify against WCAG AA (4.5:1) before locking the token, not after
- **Focus states:** none shown in static comps (expected) — every interactive element (card, button, filter checkbox, nav link) needs a visible focus ring, especially since Add to Library / Mark as Played are single-click destructive-ish or state-changing actions
- **Form labels:** Login/Register fields show placeholder text as the only label indicator in the mock — real implementation needs actual associated `<label>` elements, not placeholder-as-label
- **Skip-to-content link** for keyboard users, given the Navbar repeats on every page
- **Reduced motion:** respect `prefers-reduced-motion` for the hover/scroll animations above

---

## 9. Gaps in the Figma (things not designed yet — worth deciding now, not mid-build)

Flagging these honestly rather than quietly improvising:

1. **No empty states** — what does Library look like with 0 Backlog / 0 Played games? Needs a design (illustration + "Browse games" CTA).
2. **No loading/error/skeleton states** for API-driven grids (Home featured, Explore, Detail, related games).
3. **No mobile/tablet frames.**
4. **No profile/settings screen**, despite the brief listing "Profile / settings" as a required page.
5. **No toast/confirmation pattern** for actions like Add to Library, Mark as Played, Remove — currently these would happen with zero user feedback beyond the button itself.
6. **No pagination behavior spec for Library** — Explore uses numbered pagination, Library uses "Load More." Intentional difference, or inconsistency to flag with the team? Worth confirming before Teammate 2 builds Library and Teammate 1 builds Explore independently.
7. **Translation/i18n and RTL** — the "文A" icon is in every navbar, but no Arabic/RTL frame exists to confirm layout mirroring behavior.

---

## 10. Suggested UX Improvements (keeping the existing design language)

- Add a **visible "Saved" state** on the GameCard itself (not just the Explore corner icon) so users get confirmation without navigating away — small checkmark swap on the Add-to-Library button after click.
- On **Library**, surface the **date added** or **date marked played** per card — reinforces the "log of what you've played" framing from the project pitch, and it's a one-line addition to the card footer.
- **Explore's external-link icon** on each card is ambiguous (opens detail page? opens external RAWG/store link?) — worth a tooltip or relabel since it sits right next to "Add to Library" and the two easily get confused mid-click.
- The **404 background collage** is a fun brand moment — consider reusing that same "sea of game characters" motif faded behind the Home hero on first load (unauthenticated state) to tie the empty/lost feeling of 404 back into the brand's playful tone, rather than keeping it siloed to the error page.
- **Genre tiles** on Home are static images with text overlay; consider making them clickable filters that deep-link straight into Explore pre-filtered by that genre — turns a decorative section into a functional discovery shortcut with no new UI needed.

---

## 11. Frontend Implementation Plan — Screen → Component Map

No code yet — this is the folder/component contract we'd build against once you approve it.

```
src/
├── components/
│   ├── ui/                      # dumb, presentational, no business logic
│   │   ├── Button.tsx            (primary | secondary | danger, theme-aware)
│   │   ├── Badge.tsx              (age-rating | genre-tag | count-pill)
│   │   ├── StarRating.tsx
│   │   ├── PlatformIcons.tsx
│   │   ├── SegmentedControl.tsx
│   │   ├── SearchBar.tsx
│   │   ├── SortDropdown.tsx
│   │   ├── ViewToggle.tsx
│   │   ├── Pagination.tsx
│   │   ├── FormField.tsx
│   │   ├── ThemeToggle.tsx
│   │   ├── LanguageToggle.tsx
│   │   └── SkeletonCard.tsx       (loading state — new, not in Figma)
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   └── AuthShell.tsx          (split image/form layout used by Login+Register)
│   └── shared/
│       ├── GameCard.tsx           (variant prop: default | library | related)
│       ├── SectionHeader.tsx
│       ├── EmptyState.tsx         (new — needs design decision from §9)
│       └── LaterMark.tsx          (logo SVG)
├── features/
│   ├── home/
│   │   ├── HeroSection.tsx
│   │   ├── PlatformStrip.tsx
│   │   ├── FeaturedSection.tsx
│   │   ├── HowItWorksSection.tsx
│   │   ├── GenresSection.tsx
│   │   ├── AboutSection.tsx
│   │   ├── LibraryPreviewWidget.tsx
│   │   └── FeedbackCta.tsx
│   ├── explore/
│   │   ├── FilterSidebar.tsx
│   │   ├── ExploreGrid.tsx
│   │   └── useGameFilters.ts       (hook: search/sort/filter/pagination state)
│   ├── library/
│   │   ├── LibraryTabs.tsx         (Backlog/Played)
│   │   ├── LibraryGrid.tsx
│   │   └── useLibrary.ts           (hook: Zustand-backed backlog/played logic)
│   ├── game-detail/
│   │   ├── GameHero.tsx
│   │   ├── GameGallery.tsx
│   │   ├── GameInfo.tsx
│   │   ├── GameTags.tsx
│   │   └── RelatedGames.tsx
│   └── auth/
│       ├── LoginForm.tsx
│       └── RegisterForm.tsx
├── pages/ (or routes/)
│   ├── HomePage.tsx
│   ├── ExplorePage.tsx
│   ├── LibraryPage.tsx
│   ├── GameDetailPage.tsx
│   ├── LoginPage.tsx
│   ├── RegisterPage.tsx
│   └── NotFoundPage.tsx
```

`GameCard` is the one component worth designing very carefully before anything else — it's used on 4 of 7 screens with 3 behavioral variants (default "Add to Library" / library "Mark as Played + Remove" / detail-page "related"). Getting its prop contract right early avoids the classic mistake of three near-duplicate card components appearing across three teammates' branches.

---

## 12. Open Questions Before We Start Building

1. Can you export the actual Figma **text styles and color styles** (Figma's "Styles" panel, not just visual guesswork from the PDF)? That would let us lock exact hex values and font names instead of my visual approximations in §2.1/§2.2.
2. Mobile/tablet frames — build responsive rules from this doc's recommendations (§6), or wait for frames?
3. Profile/Settings screen — needed per the brief but absent from Figma. Should I draft a minimal version consistent with this design language, or is that explicitly out of scope for the lab?
4. Confirm the Explore-pagination vs Library-"Load More" difference is intentional.

Once you're happy with this analysis (or tell me what to correct), the next checkpoint is the **folder structure + design tokens setup** — still no feature code, just the scaffolding everyone builds on top of.
