# Figma Import — jessysiete "Workspace" tokens

`tokens.json` is a **W3C DTCG** token file. It is the single, modular source for
the Figma library and mirrors [`tokens.css`](./tokens.css) exactly. Import it with
the free **[Tokens Studio for Figma](https://tokens.studio/)** plugin.

## Token sets

| Set          | Role                | Use                                   |
|--------------|---------------------|---------------------------------------|
| `primitives` | raw palette         | **Source** — referenced, never applied directly |
| `scale`      | type, space, radius, motion | **Enabled** in every theme      |
| `light`      | semantic roles      | the **Light** theme                   |
| `dark`       | semantic roles      | the **Dark** theme                    |

Two themes are predefined in `$themes`: **Light** = `primitives + scale + light`,
**Dark** = `primitives + scale + dark`.

## Steps

1. Figma → **Plugins → Tokens Studio → Settings → import** `tokens.json`.
2. Confirm the **Light** and **Dark** themes appear under the Themes dropdown.
3. **Create Variables / Styles**: in Tokens Studio, *Export → Create variables* →
   select both themes. Tokens Studio generates a Figma **Variable collection**
   with a Light/Dark mode per semantic token, plus text + effect styles from
   `scale` and `shadow`.
4. Build components against the **semantic** variables (`color.bg`, `color.text`,
   `color.primary`, …) — never the primitives — so a single mode switch reskins
   the whole file, exactly like the site's `theme="dark"` attribute.

## Keeping Figma and code in sync

- `tokens.json` ⇄ `tokens.css` share the same names (`color.bg` ⇄ `--color-bg`).
  Change a value in one, mirror it in the other, commit together.
- To round-trip from Figma: *Tokens Studio → Export → DTCG* and diff against this
  file. Prefer editing `tokens.json` in the repo as the source of truth.

## Notes

- `color-mix()` tint ladders (`--layer-1…4`, `--hairline`) are a **CSS-runtime**
  feature with no Figma equivalent; recreate those as fixed low-opacity fills on
  the neutral text color if a component needs them in Figma.
- Font families assume **Inter** and **JetBrains Mono** are installed/enabled in
  the Figma file (both are free on Google Fonts).
