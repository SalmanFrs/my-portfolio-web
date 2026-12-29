# Salman Faris Alhaitami | Personal Portfolio Website

[![React](https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite_8-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://vercel.com/)

A modern, responsive personal portfolio website showcasing data science pipelines, machine learning projects, and full-stack web applications. Built with React 19, TypeScript, and a customized Tailwind CSS design system, with a focus on accessibility, maintainability, and a consistent user experience.

🔗 **Live Demo:** [https://salmanfarisalhaitami.cv/](https://salmanfarisalhaitami.cv/)  
📁 **Repository:** [https://github.com/SalmanFrs/my-portfolio-web](https://github.com/SalmanFrs/my-portfolio-web)

![Portfolio Preview](public/images/my-portfolio-web.png?v=2)

---

## 🌟 Key Features

- **Data-Driven Architecture:** Profile information, project details, work experience, certifications, and technical skills are centralized in `src/data/portfolioData.ts`, making content easier to update and maintain.
- **Category Filtering & Dynamic Context:** Compact pill-style category filter (`All`, `Data & ML`, `Web Development`) in the Projects section with dynamic section descriptions and accessible `aria-pressed` states.
- **Interactive Project Carousel:** Responsive 16:9 project image carousels with smooth transitions, 5-second auto-slide, pause-on-hover/focus, keyboard arrow navigation (`Left`/`Right`), and support for `prefers-reduced-motion`.
- **Subtle Falling Snow Animation:** A signature ambient effect — 28 deterministic GPU-accelerated particles with radial gradients, horizontal drift, and full `prefers-reduced-motion: reduce` support (completely hidden when reduced motion is preferred).
- **Accessible & Human-Centric UI:**
  - Keyboard focus indicators using `focus-visible` for interactive buttons and links.
  - Touch-friendly interactive elements with minimum 44 × 44 px tap targets where applicable.
  - Color contrast designed with readability and accessibility in mind.
  - Smooth scrolling with `scroll-padding-top` for fixed navbar anchor offset (disabled under `prefers-reduced-motion: reduce`).
- **Frost & Ice Design System (Arctic Minimalism):** A custom light-mode-only design system with a curated palette (`#F8FAFC` glacial white background, `#F1F5F9` ice-tinted surfaces, `#0F172A`/`#475569` slate text, `#0284C7`/`#38BDF8` glacial cyan accents), frosted glass cards (`bg-white/75 backdrop-blur-md`), subtle frost grid background, and elevation shadows.
- **Typography:** **Plus Jakarta Sans** for headings, **Inter** for body text — both loaded via Google Fonts with `font-display: swap`.
- **Certificate Showcase:** Dedicated certificate cards with certificate images, issuer information, dates, credential IDs, and verification links when available. Supports multi-image certificates (e.g., BNSP CADS).
- **Instant Actions:** CV download (Indonesian & English versions), a "Copy Email" button with clipboard feedback, and smooth section navigation with scroll-spy.
- **Mobile Overflow Prevention:** `overflow-x-hidden` on root/sections, `min-w-0` on flex/grid children containing long text/URLs, and fixed overlays use `overflow-hidden` + `pointer-events-none`.

---

## 🛠️ Technology Stack

| Category                  | Technology                                                                                                                  | Description                                               |
| ------------------------- | --------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------- |
| **Frontend Framework**    | [React 19](https://react.dev/)                                                                                              | Component-based user interface library                    |
| **Language**              | [TypeScript](https://www.typescriptlang.org/)                                                                               | Typed JavaScript for improved code maintainability        |
| **Build Tool**            | [Vite 8](https://vite.dev/)                                                                                                 | Fast development server and production bundler            |
| **Styling**               | [Tailwind CSS v3](https://tailwindcss.com/)                                                                                 | Utility-first CSS framework with customized design tokens |
| **Typography**            | [Plus Jakarta Sans](https://fonts.google.com/specimen/Plus+Jakarta+Sans) & [Inter](https://fonts.google.com/specimen/Inter) | Sans-serif typography (headings & body)                   |
| **Icons**                 | [react-icons](https://react-icons.github.io/react-icons/)                                                                   | Brand & UI icons (Fi, Lu, Si, Fa6)                        |
| **Linter & Code Quality** | [oxlint](https://oxc.rs/)                                                                                                   | JavaScript and TypeScript linting                         |
| **Deployment**            | [Vercel](https://vercel.com/)                                                                                               | Website hosting and deployment                            |

---

## 📁 Project Structure

```text
my-portfolio-web/
├── public/
│   ├── CV-Salman-Faris-Alhaitami-EN.pdf
│   ├── CV-Salman-Faris-Alhaitami-ID.pdf
│   ├── favicon.svg
│   ├── icons.svg
│   ├── profile.jpg
│   └── images/
│       ├── certifications/
│       │   ├── BNSP - Certified Associate Data Scientist 1.png
│       │   ├── BNSP - Certified Associate Data Scientist 2.png
│       │   ├── CCNA Introduction to Networks.png
│       │   ├── Code Generation and Optimization Using IBM Granite.png
│       │   ├── Fundamental Algoritma Coding Studio.png
│       │   ├── Gemini Certified Student University.png
│       │   └── TOEFL Language Center UNIKOM.png
│       ├── logos/
│       │   ├── logo-brin.svg
│       │   └── logo-unikom.svg
│       ├── australia-bushfire-dashboard.png
│       ├── brin-anomaly.png
│       ├── brin-dashboard.png
│       ├── fate-series.png
│       ├── hoyoverse.png
│       ├── image-toolkit.png
│       ├── invtrack-dashboard.png
│       ├── kariertrack-dashboard.png
│       ├── mini-blog-ibm.png
│       ├── my-portfolio-web.png
│       ├── pothole-classification.png
│       └── pothole-interface.png
├── scripts/
│   └── resize-images.py
├── src/
│   ├── components/
│   │   ├── About.tsx
│   │   ├── Certificates.tsx
│   │   ├── Contact.tsx
│   │   ├── Education.tsx
│   │   ├── Experience.tsx
│   │   ├── Footer.tsx
│   │   ├── Hero.tsx
│   │   ├── ImageModal.tsx
│   │   ├── Navbar.tsx
│   │   ├── NotFound.tsx
│   │   ├── Projects.tsx
│   │   ├── SectionHeading.tsx
│   │   ├── Skills.tsx
│   │   └── Snowfall.tsx
│   ├── data/
│   │   ├── portfolioData.ts
│   │   └── skillIcons.tsx
│   ├── types/
│   │   └── portfolio.ts
│   ├── App.css
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── .env.example
├── .gitignore
├── .oxlintrc.json
├── AGENTS.md
├── DESIGN.md
├── index.html
├── LICENSE
├── package.json
├── package-lock.json
├── postcss.config.js
├── README.md
├── tailwind.config.js
├── tsconfig.app.json
├── tsconfig.json
├── tsconfig.node.json
├── vercel.json
└── vite.config.ts
```

---

## 🚀 Getting Started

### Prerequisites

Install [Node.js](https://nodejs.org/) and npm. Use a Node.js version compatible with the dependencies specified in `package.json`.

### Installation & Setup

1. **Clone the repository:**

   ```bash
   git clone https://github.com/SalmanFrs/my-portfolio-web.git
   cd my-portfolio-web
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Start the local development server:**

   ```bash
   npm run dev
   ```

   Open the local URL shown in your terminal, typically `http://localhost:5173/`.

4. **Build for production:**

   ```bash
   npm run build
   ```

   The production-ready files will be generated in the `dist/` directory.

5. **Preview production build locally:**

   ```bash
   npm run preview
   ```

6. **Run lint checks:**

   ```bash
   npm run lint
   ```

7. **Optimize project screenshots (optional helper script):**

   ```bash
   npm run resize-images
   ```

   > _(Requires Python 3 & Pillow: `pip install Pillow`)_

---

## 📜 Available Scripts

| Script          | Command                 | Description                                                        |
| --------------- | ----------------------- | ------------------------------------------------------------------ |
| `dev`           | `npm run dev`           | Start local development server at `http://localhost:5173/`         |
| `build`         | `npm run build`         | TypeScript check (`tsc -b`) + Vite production build to `dist/`     |
| `lint`          | `npm run lint`          | Run `oxlint` for JavaScript/TypeScript linting                     |
| `preview`       | `npm run preview`       | Preview production build locally                                   |
| `resize-images` | `npm run resize-images` | Optimize project screenshots using Python script (requires Pillow) |

> The `build` script runs `tsc -b && vite build`, ensuring type safety before bundling.

---

## 🎨 Design System (Frost & Ice)

The project follows the **Frost & Ice** (Arctic Minimalism) design system defined in `DESIGN.md`. Key principles:

- **Light Mode Only:** Strictly `color-scheme: light`. No dark mode or neon-purple gradients.
- **Color Palette:**
  - `--background`: `#F8FAFC` (glacial white)
  - `--surface`: `#F1F5F9` (ice-tinted sections)
  - `--card`: `#FFFFFF` with frosted glass variant (`bg-white/75 backdrop-blur-md`)
  - `--foreground`: `#0F172A` (primary slate)
  - `--muted-foreground`: `#475569` (secondary slate)
  - `--ice`: `#0284C7` (primary glacial cyan)
  - `--ice-soft`: `#38BDF8` (soft glacial cyan)
  - `--accent`: `#E0F2FE` (light ice-blue)
  - `--accent-foreground`: `#0369A1` (deep ice-blue)
  - `--border`: `#E2E8F0` (crisp dividers)
  - `--ring`: `#38BDF8` (focus rings)
- **Typography:** Plus Jakarta Sans (headings) + Inter (body)
- **Signature Elements:** Frosted profile frame (4:5 aspect, radial halo, glass badge), frost grid background, snowfall animation
- **Accessibility:** All animations respect `prefers-reduced-motion: reduce`

---

## 📝 Customization Guide

Portfolio content is managed in `src/data/portfolioData.ts`, with related TypeScript interfaces defined in `src/types/portfolio.ts`.

### 1. Adding or Updating Projects

Add or update an entry in the `projects` array in `src/data/portfolioData.ts`. The example below illustrates the general structure; make sure the property names match the project's existing TypeScript types.

```typescript
{
  id: "your-project-id",
  title: "Project Name",
  subtitle: "Brief one-line summary",
  category: "Web Application",
  filterCategories: ["Web Development"],
  tagLabel: "Personal Project",
  images: [
    "/images/screenshot-1.png",
    "/images/screenshot-2.png"
  ],
  description: "Describe the problem, solution, implementation, and results.",
  techStack: [
    { name: "React", colorVariant: "primary" },
    { name: "TypeScript", colorVariant: "secondary" },
    { name: "Tailwind CSS", colorVariant: "neutral" }
  ],
  liveDemoUrl: "https://your-demo-url.com",
  githubUrl: "https://github.com/your-username/repository",
  isPrivate: false,
  // Optional fallback canvas fields (only used when no screenshots are provided):
  // pipelineFile: "app_pipeline.py",
  // pipelineTag: "FULLSTACK / ML",
  // visualType: "terminal" // 'wave' | 'terminal' | 'bbox'
}
```

- **Multi-Screenshot Carousel:** When `images` contains more than one file, the project carousel can display multiple screenshots.
- **Private Repositories:** For projects whose source code cannot be shared, set `isPrivate: true` and omit `githubUrl`.

### 2. Updating Profile & Resume

The portfolio supports dual-language CV viewing (Indonesian & English). Place your CV PDF files in the `public/` directory (e.g., `CV-Salman-Faris-Alhaitami-ID.pdf` and `CV-Salman-Faris-Alhaitami-EN.pdf`) and update the respective fields in `src/data/portfolioData.ts`:

```typescript
profile: {
  // ...
  cvUrlId: "/CV-Salman-Faris-Alhaitami-ID.pdf", // Indonesian version
  cvUrlEn: "/CV-Salman-Faris-Alhaitami-EN.pdf", // English version
}
```

### 3. Adding or Updating Certificates

Place certificate images in `public/images/certifications/`, then update the certificate data in `src/data/portfolioData.ts`.

Include the available details, such as the certificate name, issuer, issue date, credential ID, image path (or `imagesUrl` array for multi-page certificates), and official credential URL. Only include a verification link when a genuine link is available.

---

## 🧩 Component Overview

| Component        | File                                | Description                                                                                                                   |
| ---------------- | ----------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `About`          | `src/components/About.tsx`          | About section with profile specs, languages, location, and personal strengths.                                                |
| `Certificates`   | `src/components/Certificates.tsx`   | Certificate showcase grid with issuer info, dates, credential IDs, and verification links. Supports multi-image certificates. |
| `Contact`        | `src/components/Contact.tsx`        | Contact section with email copy button and social links. Requires `VITE_WEB3FORMS_KEY` for form submission.                   |
| `Education`      | `src/components/Education.tsx`      | Education history section.                                                                                                    |
| `Experience`     | `src/components/Experience.tsx`     | Work experience timeline with role, organization, period, location, and bullet points.                                        |
| `Footer`         | `src/components/Footer.tsx`         | Site footer with copyright and quick links.                                                                                   |
| `Hero`           | `src/components/Hero.tsx`           | Hero/landing section with name, headline, CTAs, and profile photo.                                                            |
| `ImageModal`     | `src/components/ImageModal.tsx`     | Full-screen image modal for viewing project and certificate screenshots.                                                      |
| `Navbar`         | `src/components/Navbar.tsx`         | Fixed top navigation with scroll-spy and mobile-responsive menu.                                                              |
| `NotFound`       | `src/components/NotFound.tsx`       | 404 page shown for routes other than `/`.                                                                                     |
| `Projects`       | `src/components/Projects.tsx`       | Project gallery with category filtering (All / Data & ML / Web Development) and image carousels.                              |
| `SectionHeading` | `src/components/SectionHeading.tsx` | Reusable section heading component with eyebrow label and title.                                                              |
| `Skills`         | `src/components/Skills.tsx`         | Technical skills grid grouped by category with color-coded tags.                                                              |
| `Snowfall`       | `src/components/Snowfall.tsx`       | Ambient falling snow animation (28 particles) that respects `prefers-reduced-motion`.                                         |

## 🔐 Environment Variables

Create a `.env` file in the project root based on `.env.example`:

```env
# Web3Forms Access Key (Get yours at https://web3forms.com/)
VITE_WEB3FORMS_KEY=your_web3forms_access_key_here
```

| Variable             | Required | Description                                                                                               |
| -------------------- | -------- | --------------------------------------------------------------------------------------------------------- |
| `VITE_WEB3FORMS_KEY` | Yes      | Access key for Web3Forms contact form service. Get a free key at [web3forms.com](https://web3forms.com/). |

> This variable is used by the `Contact` component to handle form submissions. Without it, the contact form will not send emails.

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).

---

## 📬 Contact & Connect

**Salman Faris Alhaitami**

- **Email:** [salmanfarisalhaitami@gmail.com](mailto:salmanfarisalhaitami@gmail.com)
- **LinkedIn:** [linkedin.com/in/salman-faris-alhaitami](https://www.linkedin.com/in/salman-faris-alhaitami)
- **GitHub:** [github.com/SalmanFrs](https://github.com/SalmanFrs)
