# Project memory

## Product intent & audience

- Official website for **Collider Studio**, a macOS particle accelerator simulation app.
- Goals: responsive homepage, about section, direct DMG download.
- Audience: macOS users (likely scientific/education-leaning) who need a simple, fast path to download the app.

## Brand personality & voice

- Minimal, precise, technical — mirrors the physics-simulation subject matter.
- Monochrome (black-and-white) identity; copy should be restrained and confident.

## Visual design & UX direction

- Black-and-white palette; strong typography-led design, minimal ornamentation.
- Layout: homepage hero with primary "Download for Mac" CTA, About section, footer.
- Preserve existing design; avoid restyling when making functional edits.

## Decisions, constraints & rationale

- Download button now points to a **Google Drive DMG link** (`https://drive.google.com/file/d/18oSlS00bFlktgeBYigs5LsMM_6G-zFlK/view?usp=sharing`), not GitHub Releases.
- Removed the `download` attribute from the link: it's ignored cross-origin; users open Drive in a new tab and click Drive's download button.
- Download link and version live in `src/site.config.ts` — single source of truth for release updates.
- Possible future move to GitHub Releases for single-click downloads; config comments note this.
- Stack: Vite + React, Tailwind, lucide-react; modules imported via `@/` alias (per `.bolt/prompt`, not restated here).
- Changes verified with build + type check before delivery.

## Open questions & assumptions

- Assumed the Drive link is the intended public distribution channel; user may switch to GitHub Releases later.
- Version number on the site may need manual sync when a new DMG is released (currently driven via `src/site.config.ts`).
- No known details yet on analytics needs, pricing/download metrics, or additional pages.