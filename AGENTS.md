<!-- antislop:start -->

# Project Guidelines & Anti-Slop Rules

## 1. Anti-Slop Directive

Before working on any task related to UI, layout, or copywriting in this portfolio project, the agent **must** read the core guideline file:

- **Core Rules:** `C:/Users/salma/.gemini/config/plugins/antislop/antislop.md`

And load the relevant skills matching the task after verifying the paths are valid:

- **Core Filter:** `C:/Users/salma/.gemini/config/plugins/antislop/skills/antislop/SKILL.md`
- **UI & Visual:** `C:/Users/salma/.gemini/config/plugins/antislop/skills/antislop-ui/SKILL.md`
- **Accessibility & Human:** `C:/Users/salma/.gemini/config/plugins/antislop/skills/antislop-human/SKILL.md`
- **Copy & Text:** `C:/Users/salma/.gemini/config/plugins/antislop/skills/antislop-copywriting/SKILL.md`

---

## 2. Usage Mode Resolution (Two Usage Modes)

The agent must follow the usage mode selection rules specified in the _"Two Usage Modes"_ section of `antislop.md`:

1. **Explicit session instruction:** Prioritize the mode instruction (`during` or `after`) explicitly provided by the user in the current session.
2. **Global preference:** If no explicit instruction is given in the session, check the global configuration (`%APPDATA%\antislop\settings.json` or `~/.config/antislop/settings.json`).
3. **Ask if unresolved:** If no mode is specified, ask the user (whether they want Mode 1: _DURING_ or Mode 2: _AFTER_) before starting UI work or planning.

Announce the active mode once according to the rules before executing or reporting:
`antislop active: <mode> (<source>).` (e.g., `session override` or `global preference`).

---

## 3. Portfolio Visual Identity Preservation

- **Preserve Identity:** Maintain the established visual identity, theme, and design style of this portfolio (`Frost & Ice` Arctic Minimalism).
- **Do Not Overhaul Arbitrarily:** `antislop` serves as a quality filter and purpose test, not a directive to redesign existing layouts solely for novelty.
- Avoid generic AI visual clichés (random gradients without context, excessive glow/blur, floating cards lacking clear information hierarchy) while preserving the unique character built into this portfolio.

---

## 4. Audit & Code Change Protocol

- For every evaluation or audit: display a numbered findings list complete with priority levels and actionable fix recommendations first.
- **User Approval Required:** Do not modify any source code files without explicit user approval of the specific items to be fixed.
<!-- antislop:end -->

---

# Project Conventions (Vite + React + TypeScript + Tailwind CSS)

## 1. Tech Stack

- **Framework**: React 19 + TypeScript (`~6.0.2`) bundled with Vite 8 (`@vitejs/plugin-react`).
- **Styling**: Tailwind CSS v3 (`tailwindcss: ^3.4.17`) with PostCSS and Autoprefixer.
- **Icons**: Exclusively use `react-icons` (`^5.7.0`, e.g., `react-icons/lu`, `react-icons/fi`, `react-icons/fa6`, `react-icons/si`). Do **not** install `lucide-react` or other icon libraries.
- **Linting / Build**: `npm run lint` (`oxlint`) and `npm run build` (`tsc -b && vite build`).

## 2. Directory & Component Structure (`src/`)

- `src/App.tsx`: Root layout assembling `Snowfall`, `Navbar`, `<main>` sections in exact order (`Hero`, `About`, `Skills`, `Experience`, `Projects`, `Education`, `Certifications`, `Contact`), and `Footer`.
- `src/components/`: Functional React components (`React.FC` or typed function components) with PascalCase filenames (e.g., `Navbar.tsx`, `Hero.tsx`, `About.tsx`, `Skills.tsx`, `Experience.tsx`, `Projects.tsx`, `Education.tsx`, `Certifications.tsx`, `Contact.tsx`, `Footer.tsx`, `Snowfall.tsx`, `ImageModal.tsx`).
- `src/data/`: Centralized structured content (`portfolioData.ts`, `skillIcons.tsx`). Keep copy, project metadata, credentials, and media references here rather than hardcoding them inside UI components.
- `src/types/`: Shared TypeScript interfaces and types (`portfolio.ts`).
- `src/index.css` & `src/App.css`: Global styles, Tailwind directives, CSS variables, font definitions (`Plus Jakarta Sans` & `Inter`), and custom keyframes (e.g., snowfall).

## 3. Static Asset Paths (`public/`)

All static assets are served from `public/` using root-relative `/` paths:

- **Profile Photo**: `/profile.jpg`
- **Project Screenshots**: `/images/<project-name>.png` (e.g., `/images/brin-dashboard.png`, `/images/invtrack-dashboard.png`)
- **Certificate Previews**: `/images/certifications/<certificate-name>.png`
- **CV PDFs**: `/CV-Salman-Faris-Alhaitami-EN.pdf` and `/CV-Salman-Faris-Alhaitami-ID.pdf`
- **Favicon / Icons**: `/favicon.svg`, `/icons.svg`

## 4. Strict Adherence to `DESIGN.md`

- **Light Mode Only**: Follow the **Frost & Ice (Arctic Minimalism)** palette in `DESIGN.md` (`#F8FAFC` background, `#F1F5F9` surface, `#0F172A` / `#475569` slate text, `#0284C7` / `#38BDF8` glacial cyan accents).
- **Forbidden Styles**: Do **not** introduce dark mode toggles, dark backgrounds, or neon-purple gradients.
- **Accessibility & Performance**: Respect `prefers-reduced-motion: reduce` for all animations (including snowfall and smooth scrolling) and prevent horizontal overflow on mobile viewports (`overflow-x-hidden`, `min-w-0`).
