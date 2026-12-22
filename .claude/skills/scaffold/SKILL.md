---
name: scaffold
description: Build new pages, sections, and components for any website by first learning the project's existing design language and conventions, then generating matching UI. Stack-agnostic (React/Next/Vue/Svelte/Astro/plain HTML+CSS, any styling approach). Use when asked to add or create a page, section, component, or block.
---

# Scaffold UI that matches the project

Add new UI to **any** website so it looks and is built like the rest of the site. The
skill is **stack-agnostic** — it works whether the project is React, Next.js, Vue,
Svelte, Astro, or plain HTML/CSS, and whether it styles with Tailwind, CSS Modules,
styled-components, SCSS, or vanilla CSS.

The core idea: **don't impose a fixed template — discover what this project already
does, then build consistently with it.**

## Step 1 — Learn the project (always do this first)

Spend a moment mapping the codebase before writing anything:

1. **Stack & structure** — check `package.json` / config files to identify the
   framework, language (TS/JS), and styling system. Note where pages, components, and
   assets live.
2. **Design language / theme** — find the single source of truth for visual style:
   CSS custom properties (`:root { --... }`), a Tailwind/theme config, a design-tokens
   file, or SCSS variables. Capture the palette, fonts, spacing scale, radii, shadows,
   and any signature treatments (e.g. gradients, clipped/angular corners, glassmorphism).
3. **Content approach** — find where copy lives. Many sites centralize it (a
   `siteData`/`content`/`config` file or CMS); others inline it. Match whatever exists.
4. **A close sibling** — open the existing page/section/component nearest to what you're
   about to build and mirror its structure, naming, imports, and class conventions.

Reuse the tokens and patterns you find. **Never hardcode a raw color/font/size when a
token for it already exists.**

## Step 2 — Build it to match

**A SECTION / block:**
- Add its copy where the project keeps content (centralized config or inline, per Step 1).
- Create the component in the project's components location, using its export style and
  naming convention.
- Reuse the site's existing header/eyebrow, heading scale, and spacing rhythm rather
  than inventing new ones.
- Loop over data for repeated items instead of copy-pasting markup.
- Register/insert it where sections are composed (e.g. the home page) in the right order.

**A PAGE / route:**
- Create it in the project's routing convention (file-based route, router entry, etc.).
- Wrap it in the site's shared chrome (header/nav + footer) and set page metadata/title
  the way existing pages do.

**A DYNAMIC/templated page:**
- Mirror an existing templated route: source records from the project's data layer, and
  handle the not-found case the way the project already does.

**A reusable COMPONENT:**
- Keep it presentational, type/document its props, and read theme tokens — don't
  redeclare colors or fonts locally.

## Carrying design across to a *new* site

When using this skill to build a different site, you can **lift a design language from a
reference** and apply it to the new project:

1. Extract the reference's tokens (palette, fonts, radii/shapes, shadows, spacing) into
   the new site's theme source of truth.
2. Reproduce its signature treatments as reusable styles — but **apply them where the UI
   calls for them, not uniformly to every element.** A signature accent (e.g. angular
   `clip-path` corners, a gradient, a particular card style) is a tool, used with intent.
3. Keep content separate from style so the same components can be re-themed.

## Optional accent reference — angular `clip-path` shapes

One reusable accent some sites use is **clipped/angular corners** via `clip-path`. Apply
only where it fits the design; match neighboring elements' cut size for consistency:

- **Slant** (TL+BR sliced): `polygon(12px 0, 100% 0, calc(100% - 12px) 100%, 0 100%)`
- **Bevel** (two corners notched): `polygon(8px 0, 100% 0, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0 100%, 0 8px)`
- **Slab** (one large diagonal edge): `polygon(30px 0, 100% 0, 100% 100%, 18px 100%)`

(A clipped element can't show a normal CSS border on its cut edge — layer a background
wrapper if an outline is needed.)

## Checklist before finishing

- [ ] Matched the project's stack, file layout, and component/export conventions.
- [ ] Reused the project's theme tokens — no off-palette raw hex/fonts/sizes.
- [ ] Followed the existing content approach (centralized vs inline).
- [ ] Consistent with sibling components' header/heading/spacing patterns.
- [ ] Styling (including any accents like `clip-path`) applied per the UI's needs, not
      forced uniformly.
- [ ] Builds/lints clean with the project's own commands.
