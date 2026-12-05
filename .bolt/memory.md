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
- Removed the `download` attribute from the link: ignored cross-origin; users open Drive in a new tab and download there.
- Download link and version live in `src/site.config.ts` — single source of truth for release updates (comments document GitHub Releases URL format).
- **Publishing:** set up GitHub Pages via GitHub Actions workflow; build uses relative base paths so the site works under the project subpath (`username.github.io/<repo>/`). User was given step-by-step git init/push instructions and told to set Pages source to "GitHub Actions" (one-time). Live at `https://USERNAME.github.io/collider-studio/` after first green Actions run.
- Planned distribution path: attach DMG to a GitHub Release (tag `v1.0`), optionally switch download link from Drive to that release asset.
- Optional custom domain support via Pages settings + DNS record (explained to user, not yet configured).
- Stack: Vite + React, Tailwind, lucide-react; modules imported via `@/` alias (per `.bolt/prompt`, not restated here).
- Changes verified with build + type check before delivery.

## Open questions & assumptions

- Assumed Drive link is the current distribution channel; GitHub Releases migration is planned but not yet done by user.
- Version number needs manual sync via `src/site.config.ts` on each release.
- Repo name assumed to be `collider-studio` / username placeholder; actual repo/username unconfirmed.
- Custom domain not yet set up; may be added later.
- No known details yet on analytics needs or additional pages.