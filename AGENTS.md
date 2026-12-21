# PBCUM_Website Agent Instructions

## Design and editing standards

Follow these rules on every change to `PBCUM_Website`. Each rule lives once below; check the referenced source files for values that may evolve.

### 1. Match the existing visual design

Documented strictly from the current repository implementation:

- **Brand & neutral colors** (`tailwind.config.js`, `src/styles/index.css`, `FrontPage.jsx`, `src/components/EventCalendar.jsx`)
  - Tailwind tokens: `umred` (`#A11217`), `ink` (`#222222`), `paper` (`#F5F5F7`), `smoke` (`#EAEAEA`).
  - Common literal colors: `#fff` and `#fafafa` (alternating section/card/footer surfaces), `#881116` (`.btn-primary:hover` and `ProgramModal` CTA hover), `#F1ECE7` (officer portrait tint in `src/components/CommitteeGrid.jsx`).
  - Calendar-only surface palette in `src/components/EventCalendar.jsx`: `#F3F4F7` card, `#EBEDF3` legend, `#EAEDF3` / `#E9ECF4` / `#DEE2ED` interactive states, `TODAY_ACCENT` `#B32D32`.
  - Event/department dots on the calendar are softened display-only via `toPastel()` in `src/components/EventCalendar.jsx`.
  - Existing JSX uses several non-default Tailwind v3 opacity steps without brackets (e.g., `text-black/58`, `border-black/6`, `border-black/8`, `text-umred/68`). Because `tailwind.config.js` does not extend `opacity`, Tailwind v3 only emits CSS for standard steps (`0, 5, 10, ..., 100`) or bracketed values (`black/[0.06]`, `black/60`). Do not bulk-rewrite existing classes unprompted; use valid standard steps or bracketed arbitrary values for new CSS that must render.
- **Typography & weights** (`tailwind.config.js`, `src/styles/index.css`, `index.html`)
  - Default / Chinese (`font-sans`, `font-display`, and base rules in `src/styles/index.css`): `"KaiTi"`, `"STKaiti"`, `"DFKai-SB"` (with CSS fallbacks `"楷体"`, `"楷体_GB2312"`, `"BiauKai"`, `"AR PL UKai CN"`, `Georgia`, `"Times New Roman"`, `serif`).
  - Latin / numbers / eyebrows / handles (`.font-latin`): `"Inter"`, `"SF Pro Display"`, `ui-sans-serif`, `system-ui` (`Inter` 400–800 loaded via Google Fonts in `index.html` and `src/styles/index.css`).
  - Weights in use: `font-normal` (body), `font-medium` (500, pills/links/captions), `font-semibold` (600, headings/buttons/eyebrows/titles), `font-bold` (700, brand marks/counts/year pills).
  - Tracking & line-height: `tracking-widest2` (`0.24em`), `tracking-widest3` (`0.32em`), `tracking-[-0.04em]` (hero/section headings), `tracking-[-0.02em]` (headings/subheadings), `leading-relaxed2` (`1.75`), `leading-comfortable` (`1.8`), prose typically `leading-[1.8]`–`leading-[1.95]`.
- **Spacing, containers & touch targets** (`tailwind.config.js`, `src/styles/index.css`, `FrontPage.jsx`, layouts)
  - Extended Tailwind spacing: `4.5` (`1.125rem`), `18` (`4.5rem`); extended scale: `106` (`1.06`).
  - Containers: `max-w-7xl` (homepage, navbar, footer), `max-w-5xl` (event/department details, history), `max-w-3xl` (calendar card, `JoinPage`, `SectionHeading`), with `px-4 sm:px-6 lg:px-8`.
  - Section vertical rhythm: `.section-base` (`6rem` / `8rem` at `sm:`), homepage bands `py-20 sm:py-24` or `py-24 sm:py-32`; detail page sections `mt-14 sm:mt-16` (`DeptPageLayout.jsx`) or `mt-16 sm:mt-20` (`EventPageLayout.jsx`).
  - Keep interactive targets at least 44px tall (`min-h-[44px]` / `h-11`); hero dot indicators use `h-11 w-7` tap boxes around `6px` dots.
  - Anchor targets `section[id], footer[id]` carry `scroll-margin-top: 8.5rem` to clear the fixed `Navbar`.
  - Use `100dvh` with `100vh` fallback (or `supports-[height:100dvh]:...`) for full-height overlays and modals (`src/styles/index.css`, `src/components/GalleryLightbox.jsx`, `src/components/ProgramsGrid.jsx`).
- **Corner radii** (`tailwind.config.js`, shared components)
  - Tokens: `rounded-2xl` (`1rem`), `rounded-3xl` (`1.5rem`), `rounded-4xl` (`2rem`), `rounded-5xl` (`2.5rem`).
  - Common shapes: `rounded-full` (buttons, pills, avatars, icon controls), `rounded-[18px]`–`rounded-[22px]` (inner panels, portraits, sponsor tiles, popup), `rounded-[24px]`–`rounded-[28px]` (program/activity/history/moment/committee cards, `IntroCard`), `rounded-[32px]`–`rounded-[36px]` (event hero/CTA banners, calendar, modals, testimonials, `JoinPage`), `rounded-[32px] sm:rounded-[38px]` (homepage hero card).
- **Borders**
  - Subtle hairline borders across light cards (`border-black/5`–`border-black/10`), glass/dark overlays (`border-white/12`–`border-white/35`), and UM-red callouts (`border-umred/15`–`border-umred/25`).
- **Shadows** (`tailwind.config.js`)
  - Tokens: `shadow-soft` (`0 20px 60px rgba(17, 24, 39, 0.08)`), `shadow-glow` (`0 0 0 1px rgba(161, 18, 23, 0.12), 0 24px 80px rgba(161, 18, 23, 0.18)`), `shadow-card-hover` (`0 32px 80px rgba(17, 24, 39, 0.12)`), `shadow-nav` (`0 10px 40px rgba(17, 24, 39, 0.09)`).
  - Horizontal scroll strips clip tall shadows, so `CommitteeGrid.jsx` intentionally uses `shadow-[0_6px_18px_rgba(17,24,39,0.06)]` with strip padding.
  - Larger modals/banners use elevated shadows: hero card `shadow-[0_40px_120px_rgba(17,24,39,0.13)]`, `ProgramModal` `shadow-[0_40px_120px_rgba(17,24,39,0.22)]`, lightbox `shadow-[0_30px_120px_rgba(0,0,0,0.38)]`, event closing CTA `shadow-[0_30px_90px_rgba(17,24,39,0.18)]`.
- **Gradients, textures, motifs & overlays** (reuse existing implementations)
  - `bg-hero-gradient` (`tailwind.config.js`): diagonal crimson-to-charcoal panel in `FrontPage.jsx` `HeroSection`.
  - `bg-soft-radial` (`tailwind.config.js`): soft page wash used on `FrontPage.jsx`, `CalendarSection`, `DeptPageLayout.jsx`, `EventPageLayout.jsx`, `JoinPage.jsx`, `ErrorBoundary.jsx`, and `NotFound*`.
  - `.noise-overlay` (`src/styles/index.css`): 10×10px dot-grain overlay (`opacity: 0.07`, `mix-blend-mode: soft-light`), rendered by `GradientOrbs` (`src/components/ui/GradientOrbs.jsx`) alongside two blurred radial orbs behind the homepage hero.
  - `.glass-panel` (`src/styles/index.css`) and `-webkit-backdrop-filter` / `@supports not (...)` solid-color fallbacks for Android WebView compatibility on the navbar, glass panels, and modal backdrops.
  - 回纹 (nested L-bar meander) SVG motif: already built in `IntroCard` (`src/components/shared/IntroCard.jsx`, top-right), `ProgramCard` (`src/components/ProgramsGrid.jsx`, bottom-right for events / top-right for departments), and `HuiwenWatermark` (`FrontPage.jsx`, section watermarks in `HistorySection` and `CalendarSection`). Reuse those rather than drawing new decorative SVG motifs.
  - Photo scrims: bottom-weighted dark linear gradients in `HeroGallerySlider` (`FrontPage.jsx`), `GalleryLightbox.jsx`, and `ImageDetailModal`; optional event hero image uses `bg-black/50` plus corner radial tints in `EventPageLayout.jsx`.
  - Button classes (`src/styles/index.css`): `.btn-primary`, `.btn-secondary`, `.btn-ghost-white` (pill, `min-height: 44px`).
- **Hover, motion & modals**
  - `future.hoverOnlyWhenSupported: true` in `tailwind.config.js` wraps every `hover:` utility in `@media (hover: hover) and (pointer: fine)`. Anything hidden until hover must use the same media query (see `[@media(hover:hover)_and_(pointer:fine)]:...` in `src/components/ProgramsGrid.jsx`) so touch devices never get stuck or hide controls.
  - Shared motion constants: `MOTION`, `HOVER_TRANSITION`, `CSS_HOVER_DURATION` in `src/components/ui/animations.js`.
  - Scroll reveal: `useInView` / `Reveal` in `src/hooks/useInView.jsx` (one-shot fade-up `translateY(22px)` → `0`, `0.6s cubic-bezier(0.22,1,0.36,1)`).
  - Framer Motion transitions: `AnimatePresence` + `motion` in `FrontPage.jsx`, `Navbar.jsx`, `ProgramsGrid.jsx` (`easing = [0.22, 1, 0.36, 1]`), `GalleryLightbox.jsx`, `TestimonialsCarousel.jsx`.
  - CSS keyframes (`tailwind.config.js`): `animate-float` (8s), `animate-drift` (12s), `animate-marquee` (26s), `animate-fade-up` (0.7s), `animate-scale-in` (0.5s).
  - `IntroSplash` (`src/components/IntroSplash.jsx`): hard-load/reload split-panel overlay on `/` only (`cubic-bezier(0.76, 0, 0.24, 1)`).
  - Always respect `prefers-reduced-motion` (global CSS rule in `src/styles/index.css`, JS checks in `useInView`, `ProgramsGrid`, `IntroSplash`, `CommitteeGrid`).
  - Modals portal to `document.body` (`createPortal`) and use `useModalInteraction` (`src/hooks/useModalInteraction.js`) for focus trap, `Escape`, `inert` background, and scroll lock.

### 2. Preserve each page’s identity

- **Shared vs. page-local styles**
  - *Shared site-wide*: `Navbar`, `Footer`, `ErrorBoundary`, `IntroSplash`, `bg-soft-radial`, `src/styles/index.css` tokens/buttons, `SectionHeading`, `IntroCard`, `GalleryLightbox` / `ImageDetailModal`, `Reveal`.
  - *Homepage (`FrontPage.jsx`)*: anchored in `umred` (`#A11217`) across hero, About, History, Calendar bar/today marker, Testimonials, Footer, and section eyebrows; sections alternate `bg-white`, `bg-[#fafafa]`, and `bg-soft-radial`.
  - *Event pages (`src/pages/events/*.jsx` → `EventPageLayout.jsx`)*: each file exports a single `CONTENT` object that drives the homepage card, modal, calendar, and detail page. `event.accent` colors the rounded hero banner, `TourSchedule` step chips, and closing CTA panel; `event.accentHex` colors `IntroCard`, the homepage card top bar/bottom gradient wash/回纹 corner, and pastelized calendar dots. Closing CTA primary button is white with `text-umred`; section eyebrows stay `text-umred/68` (except `IntroCard`, which uses `accent`).
  - *Department pages (`src/pages/departments/*.jsx` → `DeptPageLayout.jsx`)*: each file exports a single `CONTENT` object that drives the homepage card, modal, committee card dot/portrait tint, calendar, and detail page. Hero sits on `bg-white` (no full-bleed colored gradient banner) with a logo card (or `accentHex` icon fallback), optional `vibe`/`founded`/`memberCount` chips, and a subtle `accentHex` divider line. `dept.accentHex` colors `IntroCard`, history top bar and founder pills, purpose blockquote border, objective check icons, fit quote rail, activity bottom strip, moment year pills, and join card top bar; `dept.accent` drives `InitialsAvatar` and icon fallback. Section eyebrows stay `text-umred/68` and primary buttons use `.btn-primary` (`#A11217`).
- **Source of per-page accents**: check `accentHex` and `accent` inside each page’s `CONTENT` object. Accents are sampled from each logo (`python scripts/logo-colors.py` after swapping a logo); monochrome logos use intentional fallbacks (`DaXiang`: `#3F3A36`, `QuanBian`: `#1C2B4A`).
  - Events (`src/pages/events/`): `BoShu.jsx` (`event-05`, `#8B5E10`), `DaXiang.jsx` (`event-03`, `#3F3A36`), `QuanBian.jsx` (`event-04`, `#1C2B4A`), `QZH.jsx` (`event-02`, `#A84830`), `XXY.jsx` (`event-01`, `#4F7D57`).
  - Departments (`src/pages/departments/`): `BianLun.jsx` (`dept-03`, `#1A3A9E`), `HuaWenBan.jsx` (`dept-04`, `#9B2335`), `SheFu.jsx` (`dept-07`, `#C2477A`), `ShengXun.jsx` (`dept-06`, `#1C2B4A`), `WenHua.jsx` (`dept-02`, `#B8301A`), `XiangSheng.jsx` (`dept-01`, `#1D6348`), `YaoLanShou.jsx` (`dept-05`, `#6B3FA0`).
- **When editing or adding a page**:
  - Edit a page using its own `accentHex`/`accent` and background treatment — never impose another page’s colors.
  - When adding a new event or department page, copy the closest existing page (e.g., `XXY.jsx` / `QZH.jsx` / `DaXiang.jsx` for events; `XiangSheng.jsx` for `gallery` + `moments` or `WenHua.jsx` / `SheFu.jsx` for `photoSections` on departments), keep `EventPageLayout` or `DeptPageLayout`, register it in `src/pages/events/index.js` or `src/pages/departments/index.js`, and map its slug in `src/App.jsx`.
  - Unfinished fields marked with `// TODO` are automatically stripped by `withoutScaffold()` in `src/data/publishing.js`; omitted sections simply do not render.

### 3. Keep edits local by default

- A request for one card, section, or page applies only to that target.
- Before editing a shared component (`src/components/**`), layout (`DeptPageLayout.jsx`, `EventPageLayout.jsx`), global stylesheet (`src/styles/index.css`), or `tailwind.config.js`, search all usages first so you know every affected page.
- Prefer an existing `CONTENT` field, component prop (e.g., `galleryTitle`, `momentsEyebrow`, `photoSections`, `introSections`, `heroImage`, `joinPoster`), or local class over changing shared defaults.
- When editing an event or department’s text, dates, photos, or accent, edit its `CONTENT` object — that single source feeds cards, modals, calendar, committee dots, and detail pages.

### 4. Preserve the surrounding experience

- Keep existing layout, section order, navigation links, URL slugs (`/events/event-01`..`05`, `/departments/dept-01`..`07`, `/join` — never rename keys in `EVENT_PAGES`/`DEPT_PAGES` in `src/App.jsx` without updating `slug`), bilingual Chinese/English/Malay copy, image crops (`object-cover` vs `object-contain` for logos/posters, `modalObjectPosition`, `aspect-[4/5]` posters, `aspect-[3/4]` portraits), responsive behavior, and interactions unless explicitly requested.
- Use existing components and installed dependencies (`react`, `react-router-dom`, `framer-motion`, `lucide-react`, `tailwindcss`).
- Skip unrelated refactoring, reformatting, opacity/class cleanups, and unrequested visual polish.
- Do not delete photographer `credit` attributions in `moments` or alter source citations (e.g., `historySource`, `emblemDetails`).

### 5. Ask before making a major change

- Get explicit user approval before: changing the site-wide palette or font stack, redesigning navigation, replacing a shared layout (`DeptPageLayout.jsx`, `EventPageLayout.jsx`), or adding a new dependency.
- If the user already explicitly requested that exact change, proceed without re-asking.
- For vague requests (e.g., “make this nicer”), make the smallest change that matches the target page’s existing design. Ask one focused question only if different interpretations would materially change the result.

### 6. Verify the edit

- Run `npm run build` after code changes (`vite build`).
- For visual changes, inspect the affected page at both desktop and mobile widths when a preview is available (`npm run dev` / `npm run preview`).
- If you edited a shared component, layout, stylesheet, or Tailwind token, also check at least one other page that uses it (e.g., homepage + one event + one department page).
- For photo changes in `public/`, run `python scripts/optimise-photos.py --check` if Python dependencies are installed (`scripts/README.md`).
- In the final response, report exactly what you verified and call out anything you could not verify (e.g., no visual browser check or skipped build for docs-only edits).

### Quick lookup table

| Common task | Primary file(s) |
| --- | --- |
| Site-wide palette, fonts, shadows, spacing, animations, `hoverOnlyWhenSupported` | `tailwind.config.js` |
| Global CSS, `.btn-*`, `.noise-overlay`, `.glass-panel`, Android `backdrop-filter` / `dvh` fallbacks, reduced motion | `src/styles/index.css` |
| Fonts & meta tags (`Inter`, `theme-color`, title, OG tags) | `index.html` |
| Homepage sections, hero slider, About, History, section order | `FrontPage.jsx`, `src/data/about.js`, `src/data/history.js`, `src/data/siteData.js` |
| Navigation bar & mobile drawer / Footer links & contact | `src/components/Navbar.jsx`, `src/components/Footer.jsx` |
| Route table & public `/events/:slug`, `/departments/:slug` mappings | `src/App.jsx` |
| Event or department accent, copy, dates, activities, gallery, highlights, poster, social links | `src/pages/events/*.jsx`, `src/pages/departments/*.jsx` (`CONTENT` object) |
| Reorder homepage 五特活 / 七小组 cards | `src/pages/events/index.js`, `src/pages/departments/index.js` |
| Event or department card appearance, corner 回纹, bottom wash, `ProgramModal` | `src/components/ProgramsGrid.jsx` |
| Event detail layout / tour timeline / 404 | `src/components/shared/EventPageLayout.jsx`, `src/components/shared/EventPageShared.jsx` |
| Department detail layout / initials avatar / 404 | `src/components/shared/DeptPageLayout.jsx`, `src/components/shared/DeptPageShared.jsx` |
| Shared `简介` panel with left rail & 回纹 motif | `src/components/shared/IntroCard.jsx` |
| Gallery grid & photo detail lightbox modal | `src/components/GalleryLightbox.jsx`, `src/hooks/useModalInteraction.js` |
| Committee cards, strips, roles & Instagram links | `src/components/CommitteeGrid.jsx`, `src/data/siteData.js` (`committee`) |
| Homepage calendar display, pastel dot math & data aggregation | `src/components/EventCalendar.jsx`, `src/data/calendar.js`, `src/data/dates.js`, `src/data/siteData.js` (`otherEvents`) |
| Testimonials carousel / Sponsor marquee / Join page | `src/components/TestimonialsCarousel.jsx`, `src/components/SponsorMarquee.jsx`, `src/pages/JoinPage.jsx` |
| Draft `// TODO` stripping | `src/data/publishing.js` |
| Hero blurred orbs + dot grain / Intro split-panel splash | `src/components/ui/GradientOrbs.jsx`, `src/components/IntroSplash.jsx` |
| Scroll reveal / Shared motion constants | `src/hooks/useInView.jsx`, `src/components/ui/animations.js` |
| Sample logo accent color / Optimize photos in `public/` | `scripts/logo-colors.py`, `scripts/optimise-photos.py`, `scripts/README.md` |
