[<!-- markdownlint-disable MD033 MD041 -->

<div align="center">

# `jessysiete.com` — V3 Overhaul Roadmap

**Portfolio Redesign & Full-Stack Expansion**

[![Status](https://img.shields.io/badge/status-in%20progress-blue)](#)
[![Branch](https://img.shields.io/badge/branch-v3-purple)](#)
[![React](https://img.shields.io/badge/react-18.2-61dafb?logo=react)](#)
[![Vite](https://img.shields.io/badge/vite-6.2-646cff?logo=vite)](#)
[![License](https://img.shields.io/badge/license-private-lightgrey)](#)

</div>

---

> [!NOTE]
> This document serves as the single source of truth for the **V3 portfolio overhaul**. Each work item is structured as a draft Jira ticket — ready to be imported into a project board or referenced in the site's own changelog. Updated **2026-12-01** (full audit).
>
> **Shipped 2026-12-01 (this session):** 🔐 **EPIC-08 security (JS7-106)** — exposed GitHub PAT removed from the client, revoked, and both Heroku apps redeployed token-free. ✅ **EPIC-05 Changelog** complete (JS7-501 data/rendering · 502 filters · 503 RSS). 🗂 **JS7-401 IA split** (Case Studies `/case-studies/*` vs Builds `/builds/*`) + **JS7-104** real case-study pages. 🧹 **JS7-105** cleanup. The changelog was also reconciled against git history (9 entries, clean semver).
>
> **Next up:** finish the **content** (JS7-403 — flesh out the three case studies; the Global Marketing one is a WIP draft with placeholders), the **JS7-703** responsive pass, cleanup (**JS7-204**, **JS7-705**), then **Phase 3 backend (EPIC-06)** and **launch (EPIC-09)** — deploy v3 to `jessysiete.com` and move the current site to `v2.jessysiete.com`.

> [!NOTE]
> **🔐 Security resolved (JS7-106, 2026-12-01).** The GitHub PAT that was inlined into the client bundle (via a `VITE_`-prefixed var) has been removed from the code, revoked by the owner, and purged from production — `jessysiete` (main) and `jessysiete-v2` (v2) were redeployed token-free with the build-time var unset. The profile section now uses unauthenticated public endpoints. Baseline guardrails to prevent recurrence are tracked in **JS7-107**.

---

## Table of Contents

- [Release Timeline](#-release-timeline)
- [Architecture Overview](#-architecture-overview)
- [Current State Audit](#-current-state-audit)
- [Epic Breakdown](#-epic-breakdown)
  - [EPIC-01: App & Routing Cleanup](#epic-01--app--routing-cleanup)
  - [EPIC-02: Navigation Overhaul](#epic-02--navigation-overhaul)
  - [EPIC-03: Homepage Positioning & Messaging](#epic-03--homepage-positioning--messaging)
  - [EPIC-04: Projects vs Widgets IA](#epic-04--projects-vs-widgets-information-architecture)
  - [EPIC-05: Changelog System](#epic-05--changelog-system)
  - [EPIC-06: Admin & Full-Stack Expansion](#epic-06--admin--full-stack-expansion)
  - [EPIC-07: Styling System Refresh](#epic-07--styling-system-refresh)
  - [EPIC-08: Security & Hardening](#epic-08--security--hardening) ✅
  - [EPIC-09: Launch & Deployment](#epic-09--launch--deployment)
- [Dependency Graph](#-dependency-graph)
- [Definition of Done](#-definition-of-done)
- [Changelog Draft Entries](#-changelog-draft-entries)

---

## 🗓 Release Timeline

| Phase | Target | Milestone | Status |
|:------|:-------|:----------|:------:|
| **Phase 0** | Q2 2026 | Audit, cleanup, routing foundation | `✅ Done` |
| **Phase 1** | Q2 2026 | Nav + Homepage + IA restructure | `✅ Done` |
| **Phase 2** | Q3 2026 | Styling refresh `✅` · Changelog system `⚪` | `🟡 In Progress` |
| **Phase 3** | Q4 2026 | Admin panel + full-stack backend | `⚪ Planned` |
| **Phase 4** | Q4 2026 | Polish, testing, launch | `⚪ Planned` |

---

## 🏗 Architecture Overview

```
jessysiete.com (v3)
├── Frontend ─────── React 18 + Vite 6 + React Router 7
├── Styling ──────── Design tokens ✅ src/styles/tokens.css + DTCG tokens.json (Figma)
├── Data ─────────── Local JSON (→ API / CMS in Phase 3)
├── API Layer ────── GitHub REST via raw fetch (public, unauthenticated — JS7-106 ✅) (→ Express/Node backend)
├── Hosting ──────── Static (→ Full-stack deploy target TBD)
└── Theme ────────── Light/Dark with CSS custom properties
```

### Current File Map

<details>
<summary><strong>Click to expand project tree</strong></summary>

```
src/
├── index.jsx                          # BrowserRouter entry
├── index.css                          # Global resets, scrollbar hiding
├── styles/                            # ✨ NEW — design-token system (JS7-701)
│   ├── tokens.css                     # Semantic CSS custom properties (light + dark)
│   ├── tokens.json                    # W3C DTCG tokens for Figma (Tokens Studio)
│   └── FIGMA_IMPORT.md                # Figma import guide
├── pages/
│   ├── App/
│   │   ├── App.jsx                    # Shell: sidebar + <Routes>
│   │   └── App.css                    # @import tokens.css; legacy vars bridged
│   ├── Home/HomePage.jsx              # Single-page scroll (Hero→Projects→Widgets→About→Changelog)
│   ├── HeroSection/HeroSection.jsx    # Positioning + categorized skills
│   ├── GitHubProfileSection/          # Live GitHub profile (raw fetch, public endpoints — no token, JS7-106 ✅)
│   ├── AboutSection/                  # ✨ Wraps the GitHub section — also mounted at /about route
│   ├── ProjectsPage/ProjectsPage.jsx  # Case study WorkCards (hrefs 404 — JS7-104)
│   ├── WidgetsPage/WidgetsPage.jsx    # Widget WorkCards
│   ├── ChangelogPage/ChangelogPage.jsx# Filters UI + placeholder (data wiring pending — JS7-501)
│   ├── NotFoundPage/                  # ✨ 404 page (JS7-101)
│   ├── Release/Release.jsx            # ⚠️ EMPTY stub — dead file, never imported (JS7-105)
│   └── ProjectDetailPage/
│       ├── PantonePage/               # Pantone 14K deep dive (+ Breadcrumb)
│       ├── PinternPage/               # The Pintern deep dive (+ Breadcrumb)
│       └── SimonPage/                 # Virtual Simon deep dive (+ Breadcrumb)
├── components/
│   ├── Nav/Nav.jsx                    # IntersectionObserver sidebar / drawer / dot-rail
│   ├── Breadcrumb/                    # ✨ Auto route trail — live on all 3 detail pages (JS7-203)
│   ├── ScrollRedirect/               # ✨ Navigate-then-scroll helper (used by /projects)
│   ├── Footer/Footer.jsx             # Desktop footer (content WIP)
│   ├── Toggle/Toggle.jsx             # Theme switcher (defaults to dark; non-standard theme= attr — JS7-705)
│   ├── ChangelogFilters/             # Type/tag filter dialog (GitHub default tags/links — JS7-502)
│   └── WorkCard/                      # ✨ Unified card (replaced 9 card components — JS7-402)
└── data/
    ├── work.js                        # ✨ CASE_STUDIES + WIDGETS (case-study hrefs 404 — JS7-104)
    ├── changelog.json                 # ⚠️ Invalid JSON — JS comments + 3 inconsistent schemas (JS7-501)
    ├── changelog.md                   # ✨ Hand-kept Keep-a-Changelog notes
    └── releases.json                  # ✨ Release index (3 entries)
```

**Repo root (new, non-`src/`):**

```
design-library/                        # ✨ In-repo "Workspace" design system (JS7-704)
├── README.md · Accessibility.md · Motion.md · Handoff.md
├── manifest.json · tokens.css · tokens.json
├── api/ · components/
PORTFOLIO_CONTEXT.MD                   # ✨ Positioning/brief handoff from planning
```

> Removed since the last map: `Header/`, `Contact/`, `ButtonCloseProject/`, `CaseStudyCard/`, and the nine `ProjectCard/` variants (JS7-103, JS7-402).

</details>

---

## 🔍 Current State Audit

> [!WARNING]
> The following issues were identified during codebase analysis. Each is addressed by a ticket below.

| # | Finding | Severity | Ticket |
|:-:|:--------|:--------:|:------:|
| 1 | `/*` catch-all route placed **before** specific routes — may shadow paths | `High` | JS7-101 |
| 2 | Homepage uses `<br />` tags (×20+) for section spacing instead of CSS | `Medium` | JS7-301 |
| 3 | ChangelogPage rendered widget cards instead of entries → now a placeholder; real entries still unwired | `High` | JS7-501 |
| 4 | ChangelogFilters tags are GitHub's defaults (Copilot, Actions, etc.) + GitHub RSS/X links — not portfolio-relevant | `Medium` | JS7-502 |
| 5 | WidgetsPage contains 15+ trailing `<br />` tags | `Low` | JS7-102 |
| 6 | 6 unused ProjectCard components still in tree (Pantone, Pintern, Simon, Graphics, Textiles, Gallery) | `Low` | JS7-103 |
| 7 | `Header` component imported but commented out | `Low` | JS7-103 |
| 8 | `Contact` component exists but is never used | `Low` | JS7-103 |
| 9 | Nav scroll detection uses DOM manipulation instead of React state | `Medium` | JS7-201 |
| 10 | `changelog.json` is invalid JSON (JS comments) with 3 inconsistent entry schemas | `High` | JS7-501 |
| 11 | Case-study links in **both** `Nav.jsx` and `work.js` point to `/projects/case1\|case2\|case3` — unrouted → every nav link **and** homepage case-study card 404s | `High` | JS7-104 |
| 12 | `package.json` carries junk deps (`"24"`, `"node"`) **plus** unused `@octokit/rest` (code uses raw `fetch`) and `dotenv` (server-only, no effect in client) | `Low` | JS7-105 |
| 13 | 🔓 **GitHub PAT inlined into the client bundle** via `VITE_GITHUB_API_KEY` — present in shipped `dist/*.js`, sent as a `Bearer` header, readable by anyone. Token is also unnecessary (public endpoints) | `🔴 Critical` | **JS7-106** |
| 14 | `src/pages/Release/Release.jsx` is an **empty** file — dead stub, never imported | `Low` | JS7-105 |
| 15 | `AboutSection` is both a homepage section (`id="about"`) and a `/about` route; Nav marks it `route:` so it's excluded from the scroll observer → scrolling past About on the homepage never activates its nav item | `Low` | JS7-204 |
| 16 | Detail pages `import` images from `public/` (`../../../../public/...`) — Vite anti-pattern; `public/` assets should be referenced by URL | `Low` | JS7-105 |

> [!NOTE]
> Findings 1–9 resolved (Phases 0–1). **#10–14 and #16 all fixed** (JS7-501/104/105/106); **#13 (JS7-106) fully resolved** — PAT revoked and both apps redeployed token-free. Still open: **#15** (About section/observer — JS7-204).

---

## 📋 Epic Breakdown

### EPIC-01 — App & Routing Cleanup

> **Goal:** Establish a clean, scalable routing foundation for all V3 features.

---

<details>
<summary><strong>JS7-101</strong> | 🔴 High | Route Order & Catch-All Fix | <code>3 pts</code></summary>

#### JS7-101: Fix route ordering and catch-all behavior

| Field | Value |
|:------|:------|
| **Type** | `🐛 Bug` |
| **Priority** | `🔴 High` |
| **Story Points** | `3` |
| **Component** | `src/pages/App/App.jsx` |
| **Sprint** | Phase 0 |
| **Status** | `📋 To Do` |

**Description**

The `/*` catch-all `<Navigate to="/" />` is the **first** `<Route>` in the `<Routes>` block. In React Router v7, route matching is ranked, so this likely works — but it's fragile and breaks the convention of placing catch-alls last. The `/projects` redirect to `/#projects` also doesn't work as expected since hash navigation from a different route requires scroll logic.

**Acceptance Criteria**

- [ ] Move `/*` catch-all to the **last** position in `<Routes>`
- [ ] Replace `<Navigate to="/#projects" />` with a component that navigates home *then* scrolls to `#projects`
- [ ] Verify all routes resolve correctly: `/`, `/widgets`, `/changelog`, `/projects/*`
- [ ] Add a proper 404 page component (even if minimal)
- [ ] Remove commented-out route stubs (`/github`, `/resume`) or convert to planned items

</details>

---

<details>
<summary><strong>JS7-102</strong> | 🟡 Medium | Remove Spacer Markup Antipatterns | <code>2 pts</code></summary>

#### JS7-102: Replace `<br />` spacers with CSS gap/margin system

| Field | Value |
|:------|:------|
| **Type** | `🔧 Tech Debt` |
| **Priority** | `🟡 Medium` |
| **Story Points** | `2` |
| **Components** | `HomePage.jsx`, `WidgetsPage.jsx`, `ProjectsPage.jsx` |
| **Sprint** | Phase 0 |
| **Status** | `📋 To Do` |

**Description**

Multiple pages use chains of `<br />` tags for vertical spacing. `HomePage.jsx` has 5 sets of `<br>×5` between sections. `WidgetsPage.jsx` has 15+ trailing `<br />` tags. This makes spacing inconsistent and impossible to manage with responsive breakpoints.

**Acceptance Criteria**

- [ ] Remove all `<br />` spacer chains from page components
- [ ] Define CSS utility class or section spacing variable (e.g., `--section-gap: 6rem`)
- [ ] Apply consistent spacing via `gap`, `margin`, or `padding` on section containers
- [ ] Verify spacing looks correct at all breakpoints (mobile, tablet, desktop)

</details>

---

<details>
<summary><strong>JS7-103</strong> | 🟢 Low | Dead Code & Unused Component Cleanup | <code>2 pts</code></summary>

#### JS7-103: Remove unused components and dead imports

| Field | Value |
|:------|:------|
| **Type** | `🧹 Cleanup` |
| **Priority** | `🟢 Low` |
| **Story Points** | `2` |
| **Components** | Multiple |
| **Sprint** | Phase 0 |
| **Status** | `📋 To Do` |

**Description**

Several components exist in the tree but are never rendered:

| Component | Path | Status |
|:----------|:-----|:------:|
| `PantoneCard` | `ProjectCard/Pantone14k/` | Unused |
| `PinternCard` | `ProjectCard/Pintern/` | Unused |
| `SimonCard` | `ProjectCard/Simon/` | Unused |
| `GraphicsCard` | `ProjectCard/Graphics/` | Unused |
| `TextilesCard` | `ProjectCard/Textiles/` | Unused |
| `GalleryCard` | `ProjectCard/Gallery/` | Unused |
| `Header` | `components/Header/` | Commented out |
| `Contact` | `components/Contact/` | Never imported |

**Acceptance Criteria**

- [ ] Audit each component — confirm no planned V3 use before removing
- [ ] Delete confirmed dead components and their CSS files
- [ ] Remove any orphaned imports or commented-out references
- [ ] Verify build completes with no warnings

</details>

---

<details>
<summary><strong>JS7-104</strong> | 🔴 High | Fix Nav → Detail-Page Route Mismatch | <code>2 pts</code></summary>

#### JS7-104: Align nav links with actual detail-page routes

| Field | Value |
|:------|:------|
| **Type** | `🐛 Bug` |
| **Priority** | `🔴 High` |
| **Component** | `src/components/Nav/Nav.jsx`, `src/data/work.js`, `src/pages/App/App.jsx` |
| **Sprint** | Phase 2 |
| **Status** | `✅ Done` (2026-12-01) |

**Description**

The Case Studies links point to `/projects/case1`, `/projects/case2`, `/projects/case3`, but `App.jsx` only defines routes for `pantone14k`, `the-pintern`, and `virtual-simon`. Every one of those clicks falls through to `NotFoundPage`.

> **Audit 2026-12-01 — wider than first logged.** The broken slugs appear in **two** places, so the 404s happen both in the sidebar *and* on the homepage:
> - `Nav.jsx` → `CASE_STUDY_LINKS` (sidebar submenu, lines 14–18)
> - `work.js` → `CASE_STUDIES[].href` (the `<WorkCard>` links rendered by `ProjectsPage`)
>
> There are also no `case1/2/3` detail-page components at all — only the three widget detail pages exist. So this is "links to nonexistent routes," not just "mismatched slugs."

**Acceptance Criteria**

- [x] Reconcile hrefs in **both** `Nav.jsx` and `work.js` with the routes registered in `App.jsx`
- [x] Canonical slugs chosen and **real detail pages built** — not stubs (now at `/case-studies/*` after the JS7-401 split below)
- [x] Verify every nav link **and** every homepage card resolves — no silent 404s
- [x] Smoke test asserts each case-study card href renders its detail page (no 404) + a drift guard that every href maps to defined content

> **✅ Delivered (2026-12-01) — real case-study pages.** One data-driven `CaseStudyPage` component + `src/data/caseStudies.js` (content keyed by slug), routed at the three `/projects/*` slugs above. `Nav.jsx`, `work.js`, and `Breadcrumb.jsx` labels all updated off the dead `case1/2/3` paths. Content follows the brief's Problem → Approach → Artifact → Outcome → Next structure, **sanitized per PORTFOLIO_CONTEXT.MD** (defensible metrics only, original mockups, no confidential data). Built on Workspace tokens; `npm run build` + 6 tests green.
>
> Note: immediately followed by the **JS7-401** IA split (below), which moved these to `/case-studies/*` and the personal builds to `/builds/*`, with back-compat redirects from the old `/projects/*` paths.

</details>

---

<details>
<summary><strong>JS7-105</strong> | 🟢 Low | Remove Junk Dependencies | <code>1 pt</code></summary>

#### JS7-105: Clean accidental entries from package.json

| Field | Value |
|:------|:------|
| **Type** | `🧹 Cleanup` |
| **Priority** | `🟢 Low` |
| **Component** | `package.json`, `src/pages/Release/`, detail pages |
| **Sprint** | Phase 2 |
| **Status** | `✅ Done` (2026-12-01) |

**Description**

`package.json` lists two accidental dependencies — `"24": "^0.0.0"` and `"node": "^25.4.0"` — likely from a mistyped `npm install`. They do nothing and muddy the manifest.

> **Audit 2026-12-01 — expanded scope.** Three more dead-weight items found:
> - **`@octokit/rest`** is a dependency, but `GitHubProfileSection` uses raw `fetch` — Octokit is never imported. (It also becomes moot once JS7-106 removes the authed call.)
> - **`dotenv`** is a dependency but is server-only; it has no effect in a Vite client build. Remove unless a backend (EPIC-06) will use it.
> - **`src/pages/Release/Release.jsx`** is a 0-byte empty file, never imported. Delete it.
> - Detail pages `import` images out of `public/` (`../../../../public/...`) — Vite serves `public/` by URL; importing from it is an anti-pattern. Move the assets under `src/assets/` or reference them by absolute URL.

**Acceptance Criteria**

- [x] Remove `"24"` and `"node"` from `dependencies`
- [x] Remove `@octokit/rest` and `dotenv` *(no backend uses them yet)*
- [x] Delete the empty `src/pages/Release/Release.jsx`
- [x] Fix the `public/` image imports on the three detail pages — 38 `import … from ".../public/assets/…"` statements converted to `/assets/…` URL constants (no more dual bundle+copy); assets confirmed served from `dist/assets/images/…`
- [x] Reinstall and confirm the lockfile updates cleanly *(`npm install` → removed 19 packages, 0 vulnerabilities)*
- [x] `npm run build` and `npm test` still pass *(build clean; 2/2 tests green)*

</details>

---

### EPIC-02 — Navigation Overhaul

> **Goal:** Transform the sidebar nav into a polished, Slack/Jira-inspired navigation system that works across all routes — not just the homepage scroll.

---

<details>
<summary><strong>JS7-201</strong> | 🔴 High | Refactor Nav to React-Driven State | <code>5 pts</code></summary>

#### JS7-201: Replace DOM-based nav with React state management

| Field | Value |
|:------|:------|
| **Type** | `♻️ Refactor` |
| **Priority** | `🔴 High` |
| **Story Points** | `5` |
| **Component** | `src/components/Nav/Nav.jsx` |
| **Sprint** | Phase 1 |
| **Status** | `📋 To Do` |

**Description**

The current nav uses `document.querySelectorAll` and manual class toggling instead of React state. The `IntersectionObserver` pattern would be more performant than the scroll listener. The nav also only works on the homepage — navigating to `/widgets` or `/changelog` directly leaves the nav with no active state.

**Acceptance Criteria**

- [ ] Replace `document.querySelector` usage with React refs or state
- [ ] Use `IntersectionObserver` API for section detection (replaces scroll math)
- [ ] Support active state on **all** routes, not just `/` scroll sections
- [ ] Maintain the color-coded section marker behavior via React state
- [ ] Nav links should use React Router `<Link>` or `<NavLink>` for non-home routes
- [ ] Clicking a nav item on a non-home route should navigate to `/#section`

</details>

---

<details>
<summary><strong>JS7-202</strong> | 🟡 Medium | Jira/Slack-Inspired Nav Design | <code>5 pts</code></summary>

#### JS7-202: Redesign sidebar with workspace-style navigation

| Field | Value |
|:------|:------|
| **Type** | `✨ Feature` |
| **Priority** | `🟡 Medium` |
| **Story Points** | `5` |
| **Component** | `src/components/Nav/` |
| **Sprint** | Phase 1 |
| **Status** | `📋 To Do` |

**Description**

Evolve the current plain-text sidebar into a **workspace-style** navigation inspired by Jira's left rail and Slack's sidebar. Think: icon + label pairs, collapsible sections, subtle hover states, and a "workspace header" at the top.

**Proposed Structure**

```
┌─────────────────────────┐
│  ☰  J. Mendez           │  ← Workspace header
│     jessysiete.com       │
├─────────────────────────┤
│  ◉  Home                 │  ← Section links
│  ◈  GitHub               │
│  ◆  Case Studies         │
│  ◇  Widgets              │
│  ◎  Changelog            │
├─────────────────────────┤
│  ▾  Projects             │  ← Collapsible group
│     Pantone 14K          │
│     The Pintern          │
│     Virtual Simon        │
├─────────────────────────┤
│  ☀/☾  Theme Toggle       │  ← Bottom-pinned
│  📄  Resume              │
│  ✉  Contact              │
└─────────────────────────┘
```

**Acceptance Criteria**

- [ ] Workspace header with name and site URL
- [ ] Icon + label for each nav item (SVG icons or emoji set)
- [ ] Collapsible "Projects" submenu listing detail pages
- [ ] Bottom-pinned utility row (theme, resume, contact)
- [ ] Hover states: subtle background highlight + scale
- [ ] Active state: bold text + accent left-border (replaces current marker)
- [ ] Mobile: collapsed hamburger or bottom tab bar
- [ ] Smooth transitions on expand/collapse (150ms ease)

</details>

---

<details>
<summary><strong>JS7-203</strong> | 🟢 Low | Breadcrumb & Page Context Indicator | <code>2 pts</code></summary>

#### JS7-203: Add breadcrumb trail for detail pages

| Field | Value |
|:------|:------|
| **Type** | `✨ Feature` |
| **Priority** | `🟢 Low` |
| **Story Points** | `2` |
| **Component** | New: `src/components/Breadcrumb/` |
| **Sprint** | Phase 1 |
| **Status** | `📋 To Do` |

**Description**

When a user navigates to `/projects/pantone14k`, there's no context for where they are. Add a simple breadcrumb: `Home / Projects / Pantone 14K` — replacing the current `ButtonCloseProject` (X button) with a more informative pattern.

**Acceptance Criteria**

- [ ] Breadcrumb component that auto-generates from route path
- [ ] Each segment is a clickable link
- [ ] Displayed at top of detail pages, above content
- [ ] Responsive: truncates on mobile with `…` for middle segments

</details>

---

<details>
<summary><strong>JS7-204</strong> | 🟢 Low | Reconcile "About" Section vs Route | <code>2 pts</code></summary>

#### JS7-204: Fix About's dual section/route identity

| Field | Value |
|:------|:------|
| **Type** | `🐛 Bug` |
| **Priority** | `🟢 Low` |
| **Component** | `src/components/Nav/Nav.jsx`, `src/pages/Home/HomePage.jsx` |
| **Sprint** | Phase 2 |
| **Status** | `📋 To Do` |

**Description**

`AboutSection` (`id="about"`) is rendered **both** as a scroll section inside `HomePage` and as a standalone `/about` route. In `Nav.jsx`, the About entry carries a `route: "/about"`, and the IntersectionObserver explicitly filters out any section with a `route` (`SECTIONS.filter((s) => !s.route)`). Net effect: scrolling past About on the homepage never activates its nav item, and clicking "About" navigates away from the homepage instead of scrolling to the section. Surfaced in the 2026-12-01 audit.

**Acceptance Criteria**

- [ ] Decide About's canonical home: in-page scroll section **or** dedicated route (not both silently)
- [ ] If it stays a homepage section, drop `route:` so the observer tracks it; if it's a route, remove it from `HomePage`
- [ ] Nav active state is correct wherever About lives
- [ ] `GitHubProfileSection` renders once per view (it currently mounts on the homepage *and* the route)

</details>

---

### EPIC-03 — Homepage Positioning & Messaging

> **Goal:** Reframe the homepage from a skills list to a compelling narrative — position Jessica as a technical product professional who builds.

---

<details>
<summary><strong>JS7-301</strong> | 🔴 High | Hero Section Rewrite | <code>5 pts</code></summary>

#### JS7-301: Redesign hero with positioning statement and narrative

| Field | Value |
|:------|:------|
| **Type** | `✨ Feature` |
| **Priority** | `🔴 High` |
| **Story Points** | `5` |
| **Component** | `src/pages/HeroSection/HeroSection.jsx` |
| **Sprint** | Phase 1 |
| **Status** | `📋 To Do` |

**Description**

The current hero has a name dropdown and a flat skills grid. It doesn't communicate **what Jessica does** or **what makes her unique**. The `<select>` for name variants is playful but may confuse visitors as the primary interaction.

**Proposed Hero Structure**

```
┌──────────────────────────────────────────────┐
│                                              │
│  Jessica Mendez                              │
│  ─────────────────                           │
│  Technical Product × Full-Stack Developer    │
│                                              │
│  I build tools, systems, and experiences     │
│  at the intersection of product thinking     │
│  and engineering craft.                      │
│                                              │
│  [View Case Studies]  [GitHub]  [Resume]     │
│                                              │
└──────────────────────────────────────────────┘
```

**Acceptance Criteria**

- [ ] Clear positioning headline: role + value proposition
- [ ] 1–2 sentence narrative bio (replace raw skills dump)
- [ ] CTA buttons linking to key sections
- [ ] Skills grid moved **below** the narrative or into a collapsible/tabbed area
- [ ] Retain the name variant easter egg in a subtler way (tooltip or hover)
- [ ] Decorative shapes either purposeful (section dividers) or removed
- [ ] Responsive: stacks vertically on mobile, reads naturally

</details>

---

<details>
<summary><strong>JS7-302</strong> | 🟡 Medium | Skills & Tech Stack Reorganization | <code>3 pts</code></summary>

#### JS7-302: Categorize and redesign skills presentation

| Field | Value |
|:------|:------|
| **Type** | `✨ Feature` |
| **Priority** | `🟡 Medium` |
| **Story Points** | `3` |
| **Component** | `src/pages/HeroSection/HeroSection.jsx` |
| **Sprint** | Phase 1 |
| **Status** | `📋 To Do` |

**Description**

The current skills list is a flat `<ul>` of 25 items with no categorization. Group by domain for scannability:

| Category | Skills |
|:---------|:-------|
| **Languages** | HTML5, CSS3, JavaScript, Python, SQL |
| **Frameworks** | React, NextJS, NodeJS, ExpressJS, Vite |
| **Styling** | TailwindCSS, Bootstrap |
| **Data & APIs** | GraphQL, MongoDB |
| **DevOps** | Git, Heroku, Docker |
| **Design** | Figma |
| **Product & Ops** | Jira, Confluence, Asana, Lattice, Zendesk, Salesforce, Hubspot |

**Acceptance Criteria**

- [ ] Skills data extracted to a structured JSON/JS object
- [ ] Rendered as categorized groups (cards, columns, or tabs)
- [ ] Each skill optionally shows an icon (favicon-style or simple SVG)
- [ ] Scannable at a glance — no more than 6–8 items visible per category
- [ ] Consider a "primary" vs "familiar with" distinction

</details>

---

### EPIC-04 — Projects vs Widgets Information Architecture

> **Goal:** Create a clear mental model for visitors: **Case Studies** = professional narrative work, **Widgets** = playful builds & experiments.

---

<details>
<summary><strong>JS7-401</strong> | 🔴 High | Define & Document the IA Model | <code>3 pts</code></summary>

#### JS7-401: Establish Projects vs Widgets taxonomy

| Field | Value |
|:------|:------|
| **Type** | `📐 Architecture` |
| **Priority** | `🔴 High` |
| **Story Points** | `3` |
| **Component** | Cross-cutting |
| **Sprint** | Phase 1 |
| **Status** | `✅ Done` (2026-12-01) |

**Description**

Currently, the distinction between "Projects" (Case Studies) and "Widgets" is unclear to visitors. The labels overlap and the detail pages (`/projects/pantone14k`) are creative builds, not the case studies shown in the grid. Proposed taxonomy:

```
📂 WORK
├── 📋 Case Studies         (Professional — process, challenges, outcomes)
│   ├── Inbox → Insight
│   ├── Global Marketing Gap
│   └── Single Source of Truth
│
└── 🧪 Builds / Widgets    (Personal — code, craft, experiments)
    ├── Pantone 14K Pendant
    ├── The Pintern
    ├── Virtual Simon
    └── (future widgets...)
```

**Acceptance Criteria**

- [x] Document the IA model (this ticket) — codified in `src/data/work.js` (`CASE_STUDIES` / `BUILDS`)
- [x] Consistent naming in nav, headings, and routes — two buckets everywhere: **Case Studies** (professional) · **Builds** (personal)
- [x] Each category has a distinct visual treatment — section accent color, card badge (`Case Study` / `Build`), and a one-line kicker under each nav group + grid header *(per-item icons deferred as optional polish)*
- [x] Route structure reflects taxonomy: `/case-studies/*`, `/builds/*` — old `/projects/*` + `/widgets` redirect to the new homes
- [x] Card components unified: one `<WorkCard>` with a `type` prop (`case-study` / `build`)

> **✅ Delivered (2026-12-01) — the "Case Studies vs Builds" split.** Chosen naming: **Case Studies** at `/case-studies/*` (resume-backed professional work) and **Builds** at `/builds/*` (free-time projects). Nav restructured into two labeled, color-distinct groups with descriptors (the old collapsible "Projects" group is gone); homepage sections renamed (`#case-studies`, `#builds`); the Builds grid now shows the three real builds (Pantone, Pintern, Simon) as linkable cards. Breadcrumbs read correctly ("Home / Case Studies / …" vs "Home / Builds / …"). Back-compat `<Navigate>` redirects keep every old `/projects/*` and `/widgets` link alive. `npm run build` + 6 tests green.

</details>

---

<details>
<summary><strong>JS7-402</strong> | 🟡 Medium | Unified Card Component | <code>5 pts</code></summary>

#### JS7-402: Build a single configurable card component

| Field | Value |
|:------|:------|
| **Type** | `♻️ Refactor` |
| **Priority** | `🟡 Medium` |
| **Story Points** | `5` |
| **Component** | `src/components/` |
| **Sprint** | Phase 1 |
| **Status** | `📋 To Do` |

**Description**

There are currently **9 separate card components** (3 CaseStudy + 3 Project + 3 unused). Replace with a single `<WorkCard>` driven by data:

```jsx
<WorkCard
  type="case-study"          // or "widget"
  title="From Inbox Chaos to Structured Insight"
  subtitle="Product Ops & Process Design"
  tags={["process", "operations"]}
  image="/assets/images/..."
  href="/case-studies/inbox-insight"
/>
```

**Acceptance Criteria**

- [ ] Single `WorkCard` component with props for all variants
- [ ] Visual distinction by `type` (color accent, badge, icon)
- [ ] Card data extracted to JSON or JS config file
- [ ] Grid layouts consume the same component
- [ ] Old individual card components deleted after migration

</details>

---

<details>
<summary><strong>JS7-403</strong> | 🔴 High | Case Study Content & Visuals | <code>5 pts</code></summary>

#### JS7-403: Finalize the three case studies

| Field | Value |
|:------|:------|
| **Type** | `✍️ Content` |
| **Priority** | `🔴 High` |
| **Story Points** | `5` |
| **Component** | `src/data/caseStudies.js`, `src/pages/CaseStudyPage/` |
| **Sprint** | Phase 2 |
| **Status** | `🟡 In Progress` |

**Description**

The three case-study pages exist and render (JS7-104), but the content is provisional. **Global Marketing Gap** is a WIP draft written from Jessica's own notes (TikTok marketplace launch) with inline `[[placeholder]]` markers and a draft banner; **Inbox→Insight** and **Source of Truth** are sanitized first drafts assembled from `PORTFOLIO_CONTEXT.MD` and need Jessica's real voice and numbers.

**Acceptance Criteria**

- [ ] Fill the Global Marketing Gap `[[placeholders]]` with real outcomes/metrics; remove the draft flag when done
- [ ] Write real content for Inbox→Insight and Source of Truth (same Problem → Approach → Artifact → Outcome → Next shape)
- [ ] Decide disclosure per `PORTFOLIO_CONTEXT.MD` — confirm what's OK to name (employer, internal systems); genericize the rest
- [ ] Use only the defensible metrics; keep the fragile ones off (per the brief)
- [ ] Add a lead visual / original mockup per case study (cards currently render a text-only focus block)
- [ ] Confirm the estimated changelog dates while here (v1.1.0 ≈ 2025-03-06, etc.)

</details>

---

### EPIC-05 — Changelog System

> **Goal:** Build a working changelog that filters, displays entries from data, and serves as a portfolio piece demonstrating product thinking.

> [!NOTE]
> **Changelog conventions (set 2026-12-01).** Entries follow semver `MAJOR.MINOR.PATCH`; the **version number shows magnitude**, the **colored `type` pill shows nature**:
>
> | Type | Version bump | Example | `View` link? |
> |:-----|:-------------|:--------|:------------:|
> | `new-release` | MAJOR / MINOR (`.0`) | `2.0.0`, `3.0.0-beta.1` | ✅ to the live/archived site |
> | `improvement` | MINOR (`.0`) | `2.2.0` | ❌ (inherits its release's site) |
> | `fix` | **PATCH (`X.Y.Z`, Z≥1)** | `2.0.1`, `2.2.1` | ❌ |
>
> So bugs/fixes always carry a patch digit, and the `View ↗` link appears only on new releases (enforced in `ChangelogEntry`). Improvements/fixes sit under their parent release in the date-sorted list.

---

<details>
<summary><strong>JS7-501</strong> | 🔴 High | Changelog Data Model & Rendering | <code>5 pts</code></summary>

#### JS7-501: Connect changelog to real data and render entries

| Field | Value |
|:------|:------|
| **Type** | `🐛 Bug / ✨ Feature` |
| **Priority** | `🔴 High` |
| **Story Points** | `5` |
| **Component** | `src/pages/ChangelogPage/`, `src/components/ChangelogEntry/`, `src/data/changelog.json` |
| **Sprint** | Phase 2 |
| **Status** | `✅ Done` (2026-12-01) |

**Description**

The ChangelogPage currently renders **widget cards** (Project1, Project2, Project4) instead of actual changelog entries. The `changelog.json` file has a template with JS comments (invalid JSON) and only 2 real entries. The filter UI exists but isn't wired to data.

**Data Contract (proposed)**

```json
{
  "id": "v3.0.0-alpha",
  "version": "3.0.0-alpha",
  "date": "2026-04-01",
  "type": "new-release",
  "tags": ["routing", "navigation", "styling"],
  "title": "V3 Overhaul Begins",
  "body": "Ground-up redesign of portfolio...",
  "highlights": [
    "New routing architecture",
    "Sidebar navigation overhaul",
    "CSS design token system"
  ],
  "links": {
    "site": "https://jessysiete.com",
    "branch": "v3"
  }
}
```

**Acceptance Criteria**

- [x] Fix `changelog.json` — valid JSON, template comments removed, one consistent schema
- [x] Populate with real entries — **9** entries, v1.0.0 → v3.0.0-beta.2, reconciled against git history (author dates; `v2.0.0` tag)
- [x] Create `<ChangelogEntry>` component to render a single entry
- [x] ChangelogPage maps over data and renders entries (no more placeholder)
- [x] Entries display: version badge, date, type tag, title, body, highlights (+ tags, optional link)
- [x] Entries sorted by date descending

> **✅ Delivered (2026-12-01).** `changelog.json` rewritten as valid JSON on one `{id, version, date, type, tags, title, body, highlights, links}` contract; new tokenized `<ChangelogEntry>` (mono version badge, colored type pill, date, highlights, tag pills); `ChangelogPage` imports + sorts + maps. Test asserts entries render and the placeholder is gone. **Reconciled 2026-12-01** against the repo's git history: dropped the two invented `3.0.0-alpha.*` entries, replaced the invented `2.0.1` with the real `2.1.1`, added `2.1.0`/`1.1.0`, enriched `2.0.0`, and fixed the `2.2.0` date — one clean semver chain v1.0.0 → v3.0.0-beta.2 (derivation in `CHANGELOG_ALT.md`).

</details>

---

<details>
<summary><strong>JS7-502</strong> | 🟡 Medium | Wire Changelog Filters to Data | <code>3 pts</code></summary>

#### JS7-502: Connect existing filter UI to changelog entries

| Field | Value |
|:------|:------|
| **Type** | `✨ Feature` |
| **Priority** | `🟡 Medium` |
| **Story Points** | `3` |
| **Component** | `src/pages/ChangelogPage/`, `src/components/ChangelogFilters/` |
| **Sprint** | Phase 2 |
| **Status** | `✅ Done` (2026-12-01) |
| **Blocked By** | JS7-501 |

**Description**

The `ChangelogFilters` component is fully built with type buttons, tag dialog, operator toggle, and clear functionality — but the `onChange` callback is a no-op. The tags are GitHub's defaults and need to be replaced with portfolio-relevant tags.

**Acceptance Criteria**

- [ ] Replace default tags with portfolio-relevant ones:

  | Tag | Label |
  |:----|:------|
  | `frontend` | Frontend |
  | `backend` | Backend |
  | `design` | Design & Styling |
  | `routing` | Routing |
  | `navigation` | Navigation |
  | `content` | Content |
  | `devops` | DevOps |
  | `api` | API Integration |
  | `accessibility` | Accessibility |
  | `performance` | Performance |

- [x] Lift filter state to `ChangelogPage`
- [x] Filter entries by `type` (all / new-releases / improvements / fixes)
- [x] Filter entries by `tags` with `or` / `and` operator support
- [x] Show "No entries match" empty state
- [x] Replace GitHub RSS/Twitter links with portfolio-relevant actions

> **✅ Delivered (2026-12-01).** Filter state lifted to `ChangelogPage`; `ChangelogFilters.onChange` now drives a `useMemo` filter (type-key → entry-type map, plus `or`/`and` tag matching) with a "No entries match" empty state. The selectable tag set is **derived from the entries** (so every filter resolves), labelled from the portfolio list. GitHub defaults replaced: the X link is now a configurable `followLink` (→ GitHub profile) and `rssUrl` points at the portfolio feed. New test clicks a type filter and asserts the empty state (8/8). **Note:** the "Copy RSS feed URL" button copies `…/changelog.xml`, which **JS7-503 still needs to generate**; and per JS7-703 the type-filter row is `overflow: hidden` on mobile (needs `auto`).

</details>

---

<details>
<summary><strong>JS7-503</strong> | 🟢 Low | Changelog RSS Feed | <code>2 pts</code></summary>

#### JS7-503: Generate RSS/Atom feed from changelog data

| Field | Value |
|:------|:------|
| **Type** | `✨ Feature` |
| **Priority** | `🟢 Low` |
| **Story Points** | `2` |
| **Sprint** | Phase 2 |
| **Status** | `✅ Done` (2026-12-01) |
| **Blocked By** | JS7-501 |

**Description**

The filters already have a "Copy RSS feed URL" button. Make it real — generate an RSS feed from the changelog data at build time (Vite plugin or build script).

**Acceptance Criteria**

- [x] Build-time script generates `public/changelog.xml` from `changelog.json` — `scripts/generate-rss.js`, wired via npm `prebuild`/`predev` (also `npm run gen:rss`)
- [x] Valid RSS 2.0 feed — self `atom:link`, RFC-822 `pubDate`, `type` as `<category>`, body+highlights in CDATA; verified well-formed
- [x] RSS URL button copies the actual feed URL (`https://jessysiete.com/changelog.xml`, set in JS7-502)
- [x] `<link rel="alternate" type="application/rss+xml">` in `index.html`

> **✅ Delivered (2026-12-01) — EPIC-05 complete.** `public/changelog.xml` is generated at build (git-ignored) and served at `/changelog.xml` (confirmed in `dist/`). 9 items, sorted newest-first. Build clean, 8/8 tests.

</details>

---

### EPIC-06 — Admin & Full-Stack Expansion

> **Goal:** Evolve from a static React SPA into a full-stack application with a backend API and admin capabilities — demonstrating backend/DevOps skills.

---

<details>
<summary><strong>JS7-601</strong> | 🟡 Medium | Backend API Foundation | <code>8 pts</code></summary>

#### JS7-601: Stand up Express/Node API server

| Field | Value |
|:------|:------|
| **Type** | `✨ Feature` |
| **Priority** | `🟡 Medium` |
| **Story Points** | `8` |
| **Sprint** | Phase 3 |
| **Status** | `📋 To Do` |

**Description**

Add a lightweight backend to serve portfolio data, handle contact form submissions, and manage changelog entries. This demonstrates full-stack capability and unblocks the admin panel.

**Proposed Stack**

```
┌─────────────────────────────────────────┐
│  Express.js API                         │
├──────────┬──────────┬───────────────────┤
│ /api/    │ /api/    │ /api/             │
│ changelog│ projects │ contact           │
├──────────┴──────────┴───────────────────┤
│  MongoDB (or SQLite for simplicity)     │
└─────────────────────────────────────────┘
```

**Acceptance Criteria**

- [ ] Express server with API routes under `/api/`
- [ ] `GET /api/changelog` — returns changelog entries (JSON)
- [ ] `GET /api/projects` — returns project data (JSON)
- [ ] `POST /api/contact` — handles contact form submissions
- [ ] Environment-based configuration (dev/prod)
- [ ] CORS configured for frontend origin
- [ ] Basic error handling middleware
- [ ] Vite dev server proxies `/api` to Express

</details>

---

<details>
<summary><strong>JS7-602</strong> | 🟡 Medium | Admin Dashboard | <code>8 pts</code></summary>

#### JS7-602: Build protected admin panel for content management

| Field | Value |
|:------|:------|
| **Type** | `✨ Feature` |
| **Priority** | `🟡 Medium` |
| **Story Points** | `8` |
| **Sprint** | Phase 3 |
| **Status** | `📋 To Do` |
| **Blocked By** | JS7-601 |

**Description**

A simple admin panel at `/admin` (protected by auth) to manage changelog entries, project data, and view contact submissions. Demonstrates CRUD operations, auth, and a polished internal tool.

**Acceptance Criteria**

- [ ] `/admin` route with simple auth gate (password or GitHub OAuth)
- [ ] Dashboard overview: entry counts, recent submissions
- [ ] Changelog CRUD: create/edit/delete entries with form UI
- [ ] Projects CRUD: create/edit/delete with image upload
- [ ] Contact inbox: view and archive submissions
- [ ] Responsive admin layout (Jira-inspired)

</details>

---

<details>
<summary><strong>JS7-603</strong> | 🟢 Low | Docker & Deployment Pipeline | <code>5 pts</code></summary>

#### JS7-603: Containerize and set up CI/CD

| Field | Value |
|:------|:------|
| **Type** | `🔧 DevOps` |
| **Priority** | `🟢 Low` |
| **Story Points** | `5` |
| **Sprint** | Phase 3 |
| **Status** | `📋 To Do` |
| **Blocked By** | JS7-601 |

**Description**

Containerize the full-stack app and establish a deployment pipeline. Demonstrates DevOps skills listed in the tech stack (Docker, Heroku).

**Acceptance Criteria**

- [ ] `Dockerfile` for production build (multi-stage: build frontend → serve with Express)
- [ ] `docker-compose.yml` for local development (app + database)
- [ ] GitHub Actions workflow: lint → test → build → deploy
- [ ] Deploy target configured (Heroku, Railway, or Fly.io)
- [ ] Environment variable management for secrets

</details>

---

### EPIC-07 — Styling System Refresh

> **Goal:** Evolve the CSS into a design token system inspired by Jira and Slack's visual language — dense, functional, and opinionated.

---

<details>
<summary><strong>JS7-701</strong> | 🔴 High | Design Token System | <code>5 pts</code></summary>

#### JS7-701: Establish CSS design token architecture

| Field | Value |
|:------|:------|
| **Type** | `📐 Architecture` |
| **Priority** | `🔴 High` |
| **Story Points** | `5` |
| **Component** | `src/pages/App/App.css`, new `src/styles/` |
| **Sprint** | Phase 2 |
| **Status** | `✅ Done` (2026-11-21) |

**Description**

The current theme uses 4 CSS variables in `App.css`. Expand into a full token system:

```css
/* src/styles/tokens.css */

:root {
  /* ─── Spacing ─── */
  --space-xs:   0.25rem;    /*  4px */
  --space-sm:   0.5rem;     /*  8px */
  --space-md:   1rem;       /* 16px */
  --space-lg:   1.5rem;     /* 24px */
  --space-xl:   2rem;       /* 32px */
  --space-2xl:  3rem;       /* 48px */
  --space-3xl:  4rem;       /* 64px */

  /* ─── Typography ─── */
  --font-sans:  'Inter', system-ui, -apple-system, sans-serif;
  --font-mono:  'JetBrains Mono', 'Fira Code', monospace;
  --text-xs:    0.75rem;
  --text-sm:    0.875rem;
  --text-base:  1rem;
  --text-lg:    1.125rem;
  --text-xl:    1.25rem;
  --text-2xl:   1.5rem;
  --text-3xl:   2rem;

  /* ─── Colors (Light) ─── */
  --color-bg-primary:    #ebdfcc;
  --color-bg-secondary:  #e0d4c1;
  --color-bg-surface:    #f5efe6;
  --color-text-primary:  #383838;
  --color-text-secondary:#6b6b6b;
  --color-text-muted:    #999;
  --color-accent:        #a1281a;
  --color-link:          #4e6851;
  --color-border:        #d4c8b6;

  /* ─── Section Accents ─── */
  --color-hero:          #17357a;
  --color-github:        #a1281a;
  --color-projects:      #4e6851;
  --color-widgets:       #4f1f50;
  --color-changelog:     #951297;

  /* ─── Radii ─── */
  --radius-sm:  4px;
  --radius-md:  8px;
  --radius-lg:  12px;
  --radius-full: 9999px;

  /* ─── Shadows ─── */
  --shadow-sm:  0 1px 2px rgba(0,0,0,0.06);
  --shadow-md:  0 2px 8px rgba(0,0,0,0.1);
  --shadow-lg:  0 4px 16px rgba(0,0,0,0.12);

  /* ─── Transitions ─── */
  --transition-fast:   150ms ease;
  --transition-normal: 300ms ease;
}
```

**Acceptance Criteria**

- [x] Create `src/styles/tokens.css` with full token set
- [ ] ~~Create `src/styles/reset.css`~~ — deferred; `index.css` reset left in place for now
- [x] Migrate existing `App.css` variables to token names (bridged — zero visual change)
- [x] Dark mode overrides use the same token names (`[theme="dark"]` + `data-theme` + `prefers-color-scheme`)
- [x] All component CSS files reference tokens (not magic numbers) — see JS7-702
- [x] Document token usage in a comment block or README

> **✅ Delivered (2026-11-21).** Semantic token layer in `src/styles/tokens.css` (primitives → roles, flipping per theme). Two extras beyond the original scope:
> - **`src/styles/tokens.json`** — W3C **DTCG** format for Figma (Tokens Studio), plus `FIGMA_IMPORT.md`.
> - **Contrast corrections baked into the tokens**: light `text-secondary` `#6b6b6b → #5e5e5e` and `text-muted` `#999 → #767676` (the originals failed WCAG AA); dark `text-on-accent` is now ink (light text on the light periwinkle/amber accents failed).
> - The browsable reference lives in JS7-704.

</details>

---

<details>
<summary><strong>JS7-702</strong> | 🟡 Medium | Component-Level Style Refresh | <code>5 pts</code></summary>

#### JS7-702: Apply Jira/Slack aesthetic to all components

| Field | Value |
|:------|:------|
| **Type** | `🎨 Design` |
| **Priority** | `🟡 Medium` |
| **Story Points** | `5` |
| **Component** | All CSS files |
| **Sprint** | Phase 2 |
| **Status** | `✅ Done` (2026-11-21) |
| **Blocked By** | JS7-701 |

**Description**

Apply the Jira + Slack-inspired direction to all components. Key design principles:

| Principle | Implementation |
|:----------|:---------------|
| **Dense but readable** | Tighter spacing, smaller text, more content per screen |
| **Functional color** | Color means something — section, status, type |
| **Monospace accents** | Code-like labels, version numbers, tags |
| **Subtle surfaces** | Cards float slightly with `shadow-sm`, borders are light |
| **Confident typography** | Bold headings, clear hierarchy, no decorative fonts |

**Acceptance Criteria**

- [x] All components use design tokens (no hardcoded values) — 19 stylesheets migrated
- [x] Cards: subtle shadow, defined border, hover lift
- [x] Typography: `Inter` for body, `JetBrains Mono` for code/labels
- [x] Buttons: consistent sizing, states (hover/active/disabled)
- [x] Links: distinguishable from text, consistent color
- [x] Section headings: monospace label + title pattern (like Jira's sidebar)
- [x] Dark mode: all components look intentional (not just inverted)

> **✅ Delivered (2026-11-21).** Migrated: App, WorkCard, Breadcrumb, Nav, Toggle, HeroSection, GitHubProfileSection, ChangelogFilters, ChangelogPage, Footer, NotFoundPage, AboutSection, HomePage, Projects/Widgets pages, and the three ProjectDetail pages. `prefers-reduced-motion` guards added throughout.
>
> **Latent bugs fixed in passing:** undefined `--error-color` (GitHub "no profile" banner had no background), `border-left: px solid` (Nav), ChangelogFilters was dark-mode-only (hardcoded white/black `rgba`), `display: absolute` (changelog marker), invalid `transition: var(--background-color)` on `body`, a stray `.` selector (Pantone), and several `opacity` dims that pushed links below AA. Committed as `2eb5c01`.

</details>

---

<details>
<summary><strong>JS7-703</strong> | 🟢 Low | Responsive & Mobile Polish | <code>3 pts</code></summary>

#### JS7-703: Responsive refinement pass

| Field | Value |
|:------|:------|
| **Type** | `🎨 Design` |
| **Priority** | `🟢 Low` |
| **Story Points** | `3` |
| **Sprint** | Phase 2 |
| **Status** | `🟡 In Progress` |
| **Blocked By** | JS7-702 |

**Description**

Ensure the Jira/Slack-inspired design translates well to mobile. The current sidebar needs a mobile strategy — Jira collapses to icons, Slack uses a drawer. Several criteria landed with the JS7-702 migration; the rest remain.

**Acceptance Criteria**

- [x] Sidebar collapses to a bottom dot-rail at `< 768px`, with a slide-in drawer
- [x] Cards stack single-column on mobile
- [ ] Typography scales down gracefully (fluid type or breakpoint steps) — only the hero steps today
- [ ] Touch targets meet 44×44px minimum — dot-rail meets it; audit the rest
- [ ] Changelog filters scroll horizontally on mobile — currently `overflow: hidden`, needs `auto`
- [ ] Test on: iPhone SE, iPhone 14, iPad, Desktop (1440px+)

</details>

---

<details>
<summary><strong>JS7-704</strong> | 🟡 Medium | Design-System Reference & Figma Tokens | <code>5 pts</code></summary>

#### JS7-704: Publish a browsable design library and Figma token source

| Field | Value |
|:------|:------|
| **Type** | `📐 Architecture / 🎨 Design` |
| **Priority** | `🟡 Medium` |
| **Component** | `src/styles/`, design-system reference |
| **Sprint** | Phase 2 |
| **Status** | `✅ Done` (2026-11-21) |
| **Blocked By** | JS7-701 |

**Description**

Turn the token system into a shareable, modular **"Workspace" design library** — one browsable reference for both code and Figma, so the system is documented rather than living only in CSS.

**Acceptance Criteria**

- [x] Browsable reference: tokens in both themes, live component gallery, motion, a11y, handoff
- [x] Nine component families specced (purpose · variants · states · accessibility): Button, Input, Card, Dialog, Tabs, Table, Toast, Badge/Tag, Avatar
- [x] Figma-ready **DTCG `tokens.json`** importable via the Tokens Studio plugin
- [x] Full WCAG AA contrast matrix, with failures flagged and corrected
- [x] Developer handoff: token naming, CSS-variable + React/TS patterns, Figma steps

> **✅ Delivered (2026-11-21).** Forward-looking to the Phase-3 admin panel (Table/Dialog/Toast are specced though not yet on the site). Open decisions flagged in the deliverable: Inter/JetBrains Mono adoption cost, the `theme=` → `data-theme` migration (**JS7-705**), and a dedicated non-brand status scale.

</details>

---

<details>
<summary><strong>JS7-705</strong> | 🟢 Low | Standardize the Theme Attribute | <code>2 pts</code></summary>

#### JS7-705: Migrate `theme="dark"` → `data-theme="dark"`

| Field | Value |
|:------|:------|
| **Type** | `♻️ Refactor` |
| **Priority** | `🟢 Low` |
| **Component** | `src/components/Toggle/Toggle.jsx`, `App.css`, token files |
| **Sprint** | Phase 2 |
| **Status** | `📋 To Do` |
| **Blocked By** | JS7-701 |

**Description**

The site toggles a **non-standard** `theme="dark"` attribute on `<html>`. `tokens.css` already honours both `theme=` and the conventional `data-theme=`, so the migration is low-risk — but standardizing on `data-theme` matches the token spec and tooling conventions.

**Acceptance Criteria**

- [ ] `Toggle.jsx` sets `data-theme` instead of `theme`
- [ ] Drop the legacy `[theme="dark"]` selectors from `App.css` / `tokens.css`
- [ ] Verify the toggle, system-preference default, and persistence still work
- [ ] No flash of wrong theme on load

</details>

---

### EPIC-08 — Security & Hardening

> **Goal:** Close the exposed-secret gap and establish a baseline security posture before any backend work. This epic exists because the 2026-12-01 audit found a live credential shipping to browsers — the kind of issue earlier reviews never scoped for.

---

<details open>
<summary><strong>JS7-106</strong> | 🔴 Critical | Remove Exposed GitHub Token from the Client | <code>3 pts</code></summary>

#### JS7-106: Stop shipping the GitHub PAT to browsers

| Field | Value |
|:------|:------|
| **Type** | `🔐 Security` |
| **Priority** | `🔴 Critical` |
| **Story Points** | `3` |
| **Component** | `src/pages/GitHubProfileSection/GitHubProfileSection.jsx`, `.env`, build/deploy |
| **Sprint** | Phase 2 (immediate) |
| **Status** | `✅ Done` (2026-12-01) |

**Description**

`GitHubProfileSection.jsx` reads a GitHub Personal Access Token from `import.meta.env.VITE_GITHUB_API_KEY` and sends it in an `Authorization: Bearer` header to `api.github.com`. Because the variable is **`VITE_`-prefixed, Vite statically replaces it with the literal token at build time** and bundles it into the client JavaScript. Verified in this audit: the token string is present in the shipped `dist/assets/index-*.js`, and the `Bearer` header is built client-side. Any visitor can read it from view-source or devtools and use it with the account's full PAT scopes.

**Why this wasn't caught earlier (honest note)**

Phases 0–2 reviews were scoped to routing, dead code, IA, the changelog, and the styling/token migration — there was never a security/secrets pass, and the audit table had no security severity. `.env` is git-ignored, so the value never appeared in a tracked diff, and `dist/` is git-ignored too, so the leak only materializes in the built artifact at deploy time — invisible to a source-only or git-history review that isn't specifically reasoning about Vite's `VITE_` inlining. The tell was in plain sight, though (`// Access token from .env file` next to a `Bearer` header in client code), and it should have been flagged. EPIC-08 exists so secrets handling is now explicitly in scope.

**Acceptance Criteria**

- [x] Remove `VITE_GITHUB_API_KEY` from the client: the public `GET /users/:u` and `/users/:u/repos` endpoints work **unauthenticated** — dropped the `Authorization` header entirely and added `loading`/`error` states + rate-limit (60/hr) handling and an `AbortController`. *(Also removed a re-introduced `const GITHUB_API_KEY = import.meta.env.VITE_GITHUB_API_KEY` line — any reference to that var re-inlines the token even when unused.)*
- [x] **Rotated/revoked the exposed PAT** — deleted by the owner (2026-12-01); the copy in any prior bundle is now a dead string
- [x] **Redeployed** the token-free build — `jessysiete` app (main → jessysiete.com) force-pushed to Heroku with `VITE_GITHUB_API_KEY` unset; `jessysiete-v2` app patched via the `v2` branch hotfix
- [ ] *(Optional / future)* If an authenticated/higher-rate call is ever needed, proxy it through the Phase-3 backend (JS7-601) so the token stays server-side; never expose it with a `VITE_` prefix
- [x] Confirm no secret remains in a fresh `dist/` build — rebuilt and grepped: **0** token prefixes, **0** `VITE_`/`GITHUB_API_KEY` refs, **0** `Authorization`/`Bearer`, **0** `CLIENT_SECRET`
- [x] Audit `.env` for other secrets (`CLIENT_SECRET` is **not** `VITE_`-prefixed → never reaches the client, confirmed absent from the bundle); dropped now-unused `@octokit/rest` + `dotenv` (and the `"24"`/`"node"` junk — JS7-105), lockfile updated (`removed 19 packages`)
- [x] Added `.env.example` (names + the `VITE_` warning) and a README "Environment & secrets" note on the inlining rule
- [x] **Style the new loading state** — added a tokenized `.gh-loading` rule (mono, muted, `prefers-reduced-motion`-guarded pulse) to `GitHubProfileSection.css`; the error path reuses `.gh-no-profile`
- [x] `npm run build` + `npm test` pass (2/2). Fixed two **pre-existing** test gaps found en route (see note)

> **✅ Resolved (2026-12-01).** Client code no longer references the token (unauthenticated public fetch with loading/error states); the PAT was revoked by the owner; and both Heroku apps were redeployed token-free with `VITE_GITHUB_API_KEY` unset. Fresh-bundle grep confirms no token / `VITE_` / `Bearer` / `CLIENT_SECRET`. The fix shipped on `v3`, `main`, and `v2`.
>
> **Pre-existing test gaps fixed to meet DoD (unrelated to the secret, really JS7-201 Nav drift):** jsdom lacks `IntersectionObserver` → added a stub in `setupTests.js`; and `getByRole("navigation")` was ambiguous now that the page has 3 nav landmarks → gave the sidebar `aria-label="Primary"` (an a11y win for distinct landmark names) and scoped the test to it.

</details>

---

<details>
<summary><strong>JS7-107</strong> | 🟢 Low | Security Baseline & Guardrails | <code>2 pts</code></summary>

#### JS7-107: Prevent the next exposed secret

| Field | Value |
|:------|:------|
| **Type** | `🔐 Security / 🔧 DevOps` |
| **Priority** | `🟢 Low` |
| **Component** | CI, repo config |
| **Sprint** | Phase 3 |
| **Status** | `📋 To Do` |
| **Blocked By** | JS7-106 |

**Description**

Add lightweight guardrails so a credential can't silently ship again. Pairs naturally with the CI work in JS7-603.

**Acceptance Criteria**

- [ ] Secret-scanning step in CI (e.g. `gitleaks`) over source **and** the built `dist/`
- [ ] Enable GitHub push protection / secret scanning on the repo
- [ ] Document the rule: only non-sensitive config may use the `VITE_` prefix
- [ ] `rel="noopener noreferrer"` audit on all `target="_blank"` links (mostly done; verify)

</details>

---

### EPIC-09 — Launch & Deployment

> **Goal:** Ship v3 to production. Move the current live portfolio to `v2.jessysiete.com` and deploy the v3 build to `jessysiete.com`, cleanly and reversibly.

---

<details>
<summary><strong>JS7-901</strong> | 🟡 Medium | Deploy v3 + Domain Repoint | <code>3 pts</code></summary>

#### JS7-901: Promote v3 to production

| Field | Value |
|:------|:------|
| **Type** | `🔧 DevOps` |
| **Priority** | `🟡 Medium` |
| **Story Points** | `3` |
| **Component** | Heroku apps, DNS, `src/data/changelog.json` |
| **Sprint** | Phase 4 |
| **Status** | `📋 To Do` |

**Description**

Two Heroku apps already exist: `jessysiete` (→ `jessysiete.com`, currently the v2-era site) and `jessysiete-v2` (→ `v2.jessysiete.com`, the archive). Promote v3 without downtime or losing the archived site.

**Acceptance Criteria**

- [ ] Point `v2.jessysiete.com` at the archived current site (`jessysiete-v2` app) and verify it serves the pre-v3 build
- [ ] Deploy the `v3` branch to the `jessysiete` app (`jessysiete.com`); confirm build runs the RSS `prebuild`
- [ ] Add `links.site` to the v3 changelog entries (beta.1/beta.2) once v3 is live, so they show a `View` link
- [ ] Smoke-test production: routes + redirects, `/changelog.xml` reachable, GitHub section loads, no console errors
- [ ] Confirm no secret in the production bundle (view-source grep for token prefixes)
- [ ] Update the `v1`/`v2` links if the archive URLs change

</details>

---

## 🔗 Dependency Graph

```mermaid
graph TD
    A[JS7-101: Route Fix] --> D[JS7-201: Nav Refactor]
    A --> E[JS7-401: IA Model]
    B[JS7-102: Remove Spacers] --> G[JS7-701: Design Tokens]
    C[JS7-103: Dead Code] --> F[JS7-402: Unified Card]
    D --> H[JS7-202: Nav Design]
    E --> F
    E --> I[JS7-301: Hero Rewrite]
    G --> J[JS7-702: Style Refresh]
    G --> R[JS7-704: DS Reference + Figma]
    G --> S[JS7-705: data-theme]
    J --> K[JS7-703: Responsive]
    L[JS7-501: Changelog Data] --> M[JS7-502: Wire Filters]
    L --> N[JS7-503: RSS Feed]
    O[JS7-601: Backend API] --> P[JS7-602: Admin Panel]
    O --> Q[JS7-603: Docker/CI]
    T[JS7-106: Remove Exposed Token] -.optional proxy.-> O
    T --> U[JS7-107: Security Baseline]
    Q --> U
```

> [!TIP]
> **Done:** Phases 0–1, EPIC-07 styling, EPIC-05 changelog (JS7-501/502/503), EPIC-08 security (JS7-106), JS7-104/105/401.
> **Next order:** **JS7-403** (case-study content) → **JS7-703** (responsive) → cleanup JS7-204 / JS7-705 → Phase 3 backend (JS7-601 → 602 → 603 → 107) → **JS7-901** launch (deploy v3 + domain repoint).

---

## ✅ Definition of Done

Every ticket is **done** when:

- [ ] Code compiles with zero warnings (`npm run build`)
- [ ] Feature works in both light and dark themes
- [ ] Responsive at all breakpoints (mobile, tablet, desktop)
- [ ] No regressions in existing functionality
- [ ] Changelog entry drafted (see below)
- [ ] Committed to `v3` branch with descriptive message

---

## 📰 Changelog Draft Entries

> These are pre-written changelog entries for completed work. Copy into `changelog.json` as tickets are closed.

<details>
<summary><strong>v3.0.0-alpha.1</strong> — Foundation</summary>

```json
{
  "id": "v3.0.0-alpha.1",
  "version": "3.0.0-alpha.1",
  "date": "2026-04-XX",
  "type": "new-release",
  "tags": ["routing", "cleanup"],
  "title": "V3 Foundation — Routing & Cleanup",
  "body": "Fixed route ordering, removed 20+ spacer <br> tags, deleted 6 unused components. The codebase is now clean and ready for the V3 feature work.",
  "highlights": [
    "Route catch-all moved to correct position",
    "CSS-based section spacing replaces <br> chains",
    "Dead components and imports removed"
  ],
  "links": {
    "branch": "v3",
    "tickets": ["JS7-101", "JS7-102", "JS7-103"]
  }
}
```

</details>

<details>
<summary><strong>v3.0.0-alpha.2</strong> — Navigation & IA</summary>

```json
{
  "id": "v3.0.0-alpha.2",
  "version": "3.0.0-alpha.2",
  "date": "2026-XX-XX",
  "type": "new-release",
  "tags": ["navigation", "design", "content"],
  "title": "V3 Navigation & Information Architecture",
  "body": "Rebuilt sidebar navigation with workspace-style design. Established clear taxonomy: Case Studies for professional work, Builds for personal projects. Hero section rewritten with positioning statement.",
  "highlights": [
    "Jira/Slack-inspired sidebar with collapsible sections",
    "IntersectionObserver-powered scroll tracking",
    "Case Studies vs Builds IA established",
    "Hero section with narrative positioning"
  ],
  "links": {
    "tickets": ["JS7-201", "JS7-202", "JS7-301", "JS7-401", "JS7-402"]
  }
}
```

</details>

<details>
<summary><strong>v3.0.0-beta.1</strong> — Design System ✅ shipped</summary>

```json
{
  "id": "v3.0.0-beta.1",
  "version": "3.0.0-beta.1",
  "date": "2026-11-21",
  "type": "new-release",
  "tags": ["design", "frontend", "accessibility"],
  "title": "The Workspace Design System",
  "body": "A Jira/Slack-inspired design-token system now powers every component. Tokens live in src/styles/tokens.css, ship to Figma as DTCG tokens.json, and are documented in a browsable design-system reference. Nineteen stylesheets migrated; contrast corrected to WCAG AA.",
  "highlights": [
    "Semantic design tokens: color (2 themes), type scale, spacing, radii, shadows, motion",
    "Every component migrated off hardcoded values; several latent CSS bugs fixed",
    "Figma-ready DTCG tokens + browsable design-system reference",
    "WCAG AA contrast corrections baked into the palette"
  ],
  "links": {
    "tickets": ["JS7-701", "JS7-702", "JS7-704"],
    "commit": "2eb5c01"
  }
}
```

</details>

<details>
<summary><strong>v3.0.0-beta.2</strong> — Changelog System (pending JS7-501)</summary>

```json
{
  "id": "v3.0.0-beta.2",
  "version": "3.0.0-beta.2",
  "date": "2026-XX-XX",
  "type": "new-release",
  "tags": ["content", "frontend"],
  "title": "A Working Changelog",
  "body": "The changelog now renders real entries from data, with type and tag filtering and an RSS feed. (Meta: this very entry.)",
  "highlights": [
    "Changelog entries rendered from data (no more placeholder cards)",
    "Type + tag filtering wired to the existing filter UI",
    "RSS feed generated at build time"
  ],
  "links": {
    "tickets": ["JS7-501", "JS7-502", "JS7-503"]
  }
}
```

</details>

---

## 📊 Sprint Summary

| Ticket | Epic | Pts | Priority | Phase | Status |
|:-------|:-----|:---:|:--------:|:-----:|:------:|
| JS7-101 | Routing | 3 | 🔴 | 0 | `✅ Done` |
| JS7-102 | Routing | 2 | 🟡 | 0 | `✅ Done` |
| JS7-103 | Routing | 2 | 🟢 | 0 | `✅ Done` |
| JS7-104 | Routing | 2 | 🔴 | 2 | `✅ Done` |
| JS7-105 | Routing | 1 | 🟢 | 2 | `✅ Done` |
| JS7-201 | Nav | 5 | 🔴 | 1 | `✅ Done` |
| JS7-202 | Nav | 5 | 🟡 | 1 | `✅ Done` |
| JS7-203 | Nav | 2 | 🟢 | 1 | `✅ Done` |
| JS7-204 | Nav | 2 | 🟢 | 2 | `📋 To Do` |
| JS7-301 | Homepage | 5 | 🔴 | 1 | `✅ Done` |
| JS7-302 | Homepage | 3 | 🟡 | 1 | `✅ Done` |
| JS7-401 | IA | 3 | 🔴 | 1 | `✅ Done` |
| JS7-402 | IA | 5 | 🟡 | 1 | `✅ Done` |
| JS7-403 | IA | 5 | 🔴 | 2 | `🟡 In Progress` |
| JS7-501 | Changelog | 5 | 🔴 | 2 | `✅ Done` |
| JS7-502 | Changelog | 3 | 🟡 | 2 | `✅ Done` |
| JS7-503 | Changelog | 2 | 🟢 | 2 | `✅ Done` |
| JS7-601 | Backend | 8 | 🟡 | 3 | `📋 To Do` |
| JS7-602 | Backend | 8 | 🟡 | 3 | `📋 To Do` |
| JS7-603 | Backend | 5 | 🟢 | 3 | `📋 To Do` |
| JS7-701 | Styling | 5 | 🔴 | 2 | `✅ Done` |
| JS7-702 | Styling | 5 | 🟡 | 2 | `✅ Done` |
| JS7-703 | Styling | 3 | 🟢 | 2 | `🟡 In Progress` |
| JS7-704 | Styling | 5 | 🟡 | 2 | `✅ Done` |
| JS7-705 | Styling | 2 | 🟢 | 2 | `📋 To Do` |
| JS7-106 | **Security** | 3 | 🔴 | 2 | `✅ Done` |
| JS7-107 | Security | 2 | 🟢 | 3 | `📋 To Do` |
| JS7-901 | Launch | 3 | 🟡 | 4 | `📋 To Do` |

**Total:** 28 tickets | **104 story points** | EPIC-01→09 · 4 phases
**Completed:** 19 tickets · 66 pts (63%) · EPIC-05 changelog · EPIC-08 security (JS7-106) · JS7-104/105/401 · EPIC-07 styling
**Remaining:** 9 tickets · 38 pts — Content JS7-403 (5) · Security JS7-107 (2) · Backend EPIC-06 (21) · responsive JS7-703 (3) · cleanup JS7-204/705 (4) · launch JS7-901 (3)

> [!IMPORTANT]
> **2026-12-01 session:** EPIC-05 (changelog) and EPIC-08 security (JS7-106) completed; JS7-104/105/401 shipped. Two new tickets added — **JS7-403** (case-study content, in progress) and **JS7-901** (deploy v3 + domain repoint). The security release-blocker is cleared: PAT revoked and production redeployed token-free.

---

<div align="center">

*Built with* 🩶 *by Jessica Mendez × Claude*

`jessysiete.com` — *v3 in progress*

</div>