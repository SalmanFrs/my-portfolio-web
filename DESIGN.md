# Frost & Ice — Design System (Arctic Minimalism)

This document defines the **Frost & Ice** (Arctic Minimalism) design system extracted from `_v0-reference/` for the portfolio project. All UI components, layouts, and styling must adhere to these tokens and rules.

---

## 1. Color Palette

The palette is strictly **light-mode only** (`color-scheme: light`). No dark mode or neon-purple gradients are permitted.

| Token | Hex / Value | Usage |
| :--- | :--- | :--- |
| `--background` | `#F8FAFC` | Glacial white primary page background |
| `--surface` | `#F1F5F9` | Ice-tinted alternating sections & secondary surfaces |
| `--card` | `#FFFFFF` | Base card surface (`bg-white/75 backdrop-blur-md` for frosted cards) |
| `--foreground` | `#0F172A` | Primary slate typography (headings, high-emphasis text) |
| `--muted-foreground` | `#475569` | Secondary slate typography (body copy, descriptions) |
| `--ice` | `#0284C7` | Primary glacial cyan accent (links, active states, labels) |
| `--ice-soft` | `#38BDF8` | Soft glacial cyan accent (rings, snow particles, subtle glows) |
| `--accent` | `#E0F2FE` | Light ice-blue pill/badge background |
| `--accent-foreground` | `#0369A1` | Deep ice-blue text on `--accent` |
| `--border` | `#E2E8F0` | Crisp `1px solid #E2E8F0` dividers and card borders |
| `--ring` | `#38BDF8` | Focus ring (`outline-ring/50`) |
| `--destructive` | `#DC2626` | Error / destructive states |

### Frosted Surfaces & Borders
- **Frosted Cards**: `bg-white/75 backdrop-blur-md` with `border border-[#E2E8F0]` or `border-sky-100`.
- **Elevation Shadows**:
  - `--shadow-frost`: `0 1px 2px rgb(15 23 42 / 0.04), 0 8px 24px -12px rgb(2 132 199 / 0.18)`
  - `--shadow-frost-lg`: `0 1px 2px rgb(15 23 42 / 0.04), 0 20px 40px -20px rgb(2 132 199 / 0.28)`
- **Frost Grid Background**: Subtle 56px × 56px cyan grid (`rgb(2 132 199 / 0.07)`) with radial fade mask (`radial-gradient(ellipse 70% 60% at 50% 40%, black 30%, transparent 75%)`).

---

## 2. Typography

- **Body Font (`--font-sans`)**: `'Inter', ui-sans-serif, system-ui, sans-serif` — colored `#475569` (`--muted-foreground`).
- **Heading Font (`--font-heading`)**: `'Plus Jakarta Sans', ui-sans-serif, system-ui, sans-serif` — colored `#0F172A` (`--foreground`).
- **Scale & Hierarchy**:
  - Headings (`h1`–`h4`) use `--font-heading` and `--foreground` (`#0F172A`).
  - Eyebrow / metadata labels use uppercase tracking (`text-[11px] font-semibold uppercase tracking-wider text-[#0284C7]`).

---

## 3. Signature Visual Elements

### Frosted Profile Photo Frame
- Aspect ratio `4/5` (`aspect-[4/5]`), `rounded-2xl`, `border-2 border-white/80`, `ring-1 ring-sky-200/70`, `shadow-frost-lg`.
- Soft radial ice-blue halo behind the frame: `bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--ice-soft)_45%,transparent),transparent)]`.
- Frosted glass overlay badge at the bottom (`inset-x-3 bottom-3 rounded-xl border border-white/80 bg-white/70 backdrop-blur-md shadow-frost`) displaying key academic/profile metrics (e.g., GPA & University).

### Subtle Lightweight Falling Snow Animation
- Fixed, non-interactive overlay (`pointer-events-none fixed inset-0 z-40 overflow-hidden`, `aria-hidden="true"`).
- **28** deterministic particles (`2px`–`5px`), radial gradient from `#38BDF8` (`--ice-soft`) to transparent, opacity `0.35`–`0.75`.
- GPU-accelerated `transform: translate3d(...)` keyframes (`14s`–`28s` linear infinite) with horizontal `--drift`.
- **Accessibility**: Completely hidden under `@media (prefers-reduced-motion: reduce)` (`.snowfall { display: none; }`).

---

## 4. Layout & Mobile Overflow Rules

- **Container**: Centered max-width container (`max-w-[1200px] mx-auto`) with responsive horizontal gutters (`px-4 sm:px-6 lg:px-8`).
- **Mobile Overflow Prevention**:
  - Never allow horizontal scroll (`overflow-x-hidden` on root/sections where needed).
  - Use `min-w-0` on flex/grid children containing long text, URLs, or code.
  - Ensure all fixed overlays (e.g., snowfall) use `overflow-hidden` and `pointer-events-none`.
  - Use `scroll-behavior: smooth` and `scroll-padding-top: 5rem` on `html` for fixed navbar anchor offset (disabled under `prefers-reduced-motion: reduce`).
