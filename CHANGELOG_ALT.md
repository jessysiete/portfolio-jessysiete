<!-- markdownlint-disable MD013 MD033 -->

# Alternative Changelog — derived from git history

> **Purpose:** a *proposal* for review. It reconstructs the changelog from the actual commits across all branches (`v2`, `v3`, `main`, and the historical `main`/`main-dev`/`theme-toggle` lines), grouped into entries using our [set framework](#framework). **Nothing here is wired to the app** — `src/data/changelog.json` is untouched. Pick what you want to port over.
>
> **Source:** the repo's own `git log --all` (author dates — the committer dates were flattened by a rebase). Tag found: `v2.0.0` at commit `790062f`.
>
> **How to read the "Action" column:** `ADD` = not in the live changelog · `UPDATE` = exists but I'd revise it · `KEEP` = already correct.

<a id="framework"></a>
## Framework reminder

| Type | Version | `View` link |
|:-----|:--------|:-----------:|
| `new-release` | MAJOR/MINOR `.0` | ✅ to the live/archived site |
| `improvement` | MINOR `.0` | ❌ |
| `fix` | PATCH `X.Y.Z` (Z≥1) | ❌ |

---

## Proposed lineage (newest → oldest)

| Version | Date | Type | Title | Action vs live changelog |
|:--------|:-----|:-----|:------|:-------------------------|
| `3.0.0-beta.2` | 2026-12-01 | new-release | Case Studies, Builds & a Working Changelog | **KEEP** (already live) |
| `3.0.0-beta.1` | 2026-11-21 | new-release | The Workspace Design System | **KEEP** |
| `2.2.1` | 2026-12-01 | fix | Security & reliability patch | **KEEP** |
| `2.2.0` | 2026-02-07 | improvement | Side-nav layout | **UPDATE** (live date 2026-02-15 is a guess; real commit is 2026-02-07, and it's the *side-nav* work — not "polish") |
| `2.1.1` | 2026-01-24 | fix | Footer & copy fixes | **ADD** (replaces the invented `2.0.1`) |
| `2.1.0` | 2026-01-22 | improvement | Widgets section | **ADD** |
| `2.0.0` | 2026-01-22 | new-release | Portfolio v2 — full rebuild | **UPDATE** (live entry is thin; real v2 was a year-long rebuild) |
| `1.1.0` | 2025-03-06 | improvement | Dark mode & brand refresh | **ADD** *(optional — pre-v2 work; could fold into v2.0.0)* |
| `1.0.0` | 2024-08-15 | new-release | Portfolio v1 — landing page | **UPDATE** (live date 2024-08-16 ≈ ok; body can be grounded) |

> **Note on the v3 alphas:** the live changelog has `3.0.0-alpha.1` (2026-04-15) and `3.0.0-alpha.2` (2026-05-20). The commits don't support those dates — the v3 work is a single burst (design tokens `b6cc170` on **2026-11-21**, everything else **2026-12-01**). **Recommendation:** drop the two invented alpha entries, or re-date/relabel them as part of `beta.1`/`beta.2`. They're the weakest part of the current changelog.

---

## Proposed entries (copy-ready)

### `2.2.0` — Side-nav layout · improvement · 2026-02-07  — **UPDATE**
<sub>Source commits: `6a0ba72` (Update layout for side nav menu), `fc4efc4`/`16bb221`/`ac0fa87` (Delete project_management)</sub>

```json
{
  "id": "v2.2.0",
  "version": "2.2.0",
  "date": "2026-02-07",
  "type": "improvement",
  "tags": ["navigation", "design"],
  "title": "Side-nav layout",
  "body": "Reworked the primary navigation into a side-rail layout and tidied the repo (removed the internal project_management directory).",
  "highlights": [
    "Sidebar-style navigation layout",
    "Repo cleanup ahead of the v3 work"
  ]
}
```

### `2.1.1` — Footer & copy fixes · fix · 2026-01-24  — **ADD**
<sub>Source commits: `e8b1527` / `2704201` (update footer txt), `790062f` (Update Github Profile fetch error message)</sub>

```json
{
  "id": "v2.1.1",
  "version": "2.1.1",
  "date": "2026-01-24",
  "type": "fix",
  "tags": ["content", "frontend"],
  "title": "Footer & copy fixes",
  "body": "Small post-release fixes: footer text and the GitHub profile fetch error message.",
  "highlights": [
    "Footer copy corrections",
    "Clearer GitHub profile fetch error message"
  ]
}
```

### `2.1.0` — Widgets section · improvement · 2026-01-22  — **ADD**
<sub>Source commit: `549d856` (Add Widgets to nav + /widgets route with placeholder cards)</sub>

```json
{
  "id": "v2.1.0",
  "version": "2.1.0",
  "date": "2026-01-22",
  "type": "improvement",
  "tags": ["navigation", "content"],
  "title": "Widgets section",
  "body": "Added a Widgets area to the nav and a /widgets route to showcase smaller builds alongside the project pages.",
  "highlights": [
    "Widgets link in the primary navigation",
    "New /widgets route"
  ]
}
```

### `2.0.0` — Portfolio v2, full rebuild · new-release · 2026-01-22  — **UPDATE**
<sub>Source: the 2025-03 → 2026-01 build — nav system (`ecf41cf`, `f680044`, `f75a977`, `fedb01d`, `f38993e`, `b36fce4`), routes + project cards (`4c24e75`, `50f3747`, `6636b53`, `b5cbfe4`), detail pages Pantone/Pintern/Simon (`1f59803`, `6af64fd`, `3c43c14`, `8ecb825`, `a5b7189`, `eb0c6a7`), GitHub API (`17e2733`, `ea24c4c`), Google Analytics (`3726d29`), mobile-first responsive (`e1be522`, `882380a`, `0a723a5`). Tagged `v2.0.0` at `790062f`.</sub>

```json
{
  "id": "v2.0.0",
  "version": "2.0.0",
  "date": "2026-01-22",
  "type": "new-release",
  "tags": ["frontend", "navigation", "content", "api"],
  "title": "Portfolio v2 — full rebuild",
  "body": "A ground-up rebuild into a multi-route React app: a custom navigation system, dedicated project detail pages (Pantone 14K, The Pintern, Virtual Simon), a live GitHub profile via the API, analytics, and a mobile-first responsive pass.",
  "highlights": [
    "Custom nav: routes, active states, scroll tracking, persisted location",
    "Project detail pages — Pantone 14K, The Pintern, Virtual Simon",
    "Live GitHub profile + repos via the GitHub API",
    "Mobile-first responsive layout + Google Analytics"
  ],
  "links": { "site": "https://v2.jessysiete.com" }
}
```

### `1.1.0` — Dark mode & brand refresh · improvement · 2025-03-06  — **ADD (optional)**
<sub>Source commits: `474ae29` (create toggle), `08b8ae1` (dark/light toggle), `3caa2af` (moon icon), `9593020` (logo responsive to theme), `de5469c`/`ce585f6` (logo SVG), `37566b2` (footer), `7b5d9bc` (resume file)</sub>

```json
{
  "id": "v1.1.0",
  "version": "1.1.0",
  "date": "2025-03-06",
  "type": "improvement",
  "tags": ["design", "frontend"],
  "title": "Dark mode & brand refresh",
  "body": "Added a light/dark theme toggle, a theme-responsive SVG logo, and refreshed the footer and resume.",
  "highlights": [
    "Light/dark mode toggle",
    "Theme-responsive vector logo",
    "Footer + resume updates"
  ]
}
```

> ⚠️ This work predates the `v2.0.0` tag, so it's really part of the v2 build. Include it as `1.1.0` only if you want to show incremental history; otherwise fold these highlights into `v2.0.0`.

### `1.0.0` — Portfolio v1, landing page · new-release · 2024-08-15  — **UPDATE**
<sub>Source commits: `730fc4d` (first commit), `c1b02e3` (Heroku deploy config), `a7313ab` (About link), `11884f1`/`06432d5` (README)</sub>

```json
{
  "id": "v1.0.0",
  "version": "1.0.0",
  "date": "2024-08-15",
  "type": "new-release",
  "tags": ["frontend"],
  "title": "Portfolio v1 — landing page",
  "body": "The first version of jessysiete.com: a lightweight, responsive single-page landing site built with Vite + React, deployed on Heroku.",
  "highlights": [
    "Responsive single-page landing",
    "Vite + React foundation",
    "Deployed on Heroku"
  ],
  "links": { "site": "https://v1.jessysiete.com" }
}
```

---

## What differs from the live `changelog.json`

- **Replace** the invented `2.0.1` (“Post-launch fixes” — bio resize, nav tab) → those commits (`65d7f3b` resize gh bio, `e821029` nav tab resize) are **2025, pre-v2.0.0 tag**, so they belong *inside* `v2.0.0`, not a later patch. Use `2.1.1` (real, 2026-01-24) for the actual post-release fixes instead.
- **Enrich** `2.0.0` — the live entry ("project pages, perf, resume") undersells a year-long rebuild. Proposed body/highlights above.
- **Fix the `2.2.0` date** — live is `2026-02-15` (guess); the real side-nav commit is `2026-02-07`, and it's navigation work, not "polish."
- **Add** `2.1.0` (Widgets) and optionally `1.1.0` (dark mode).
- **Reconsider the v3 alphas** — `3.0.0-alpha.1/.2` have invented dates the commits don't support (see note above).
- **Keep** `3.0.0-beta.1`, `3.0.0-beta.2`, and `2.2.1` as-is.

> Dates I'm confident in: `2024-08-15`, `2026-01-22` (tag), `2026-01-24`, `2026-02-07`, `2026-11-21`, `2026-12-01`. The `2025-03-06` (v1.1.0) is the last commit in that cluster — adjust to taste.
