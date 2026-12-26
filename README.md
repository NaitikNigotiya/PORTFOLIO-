# Naitik Nigotiya — Portfolio (`portfolio-3d/`)

Personal portfolio of **Naitik Nigotiya** (Frontend Developer & Visual Designer, B.Tech CSE at Bennett University), upgraded into a Next.js App Router architectural monograph inside `portfolio-3d/` while archiving the original static HTML/CSS/JS site under `legacy-archive/`.

## Repository Structure

```text
portfolio/
├── portfolio-3d/      # Active Next.js 16 (App Router) + TypeScript + Tailwind CSS v4 portfolio
│   ├── src/
│   │   ├── app/       # App Router pages (/, /works/[slug]) & self-hosted variable fonts
│   │   ├── components/# Layout, Santalarch chapters, Case Study drawer & motion choreography
│   │   └── data/      # Typed projects (12), certificates (5), stack (17) & profile data
│   └── public/images/ # Local optimized portfolio photography, previews & credentials
├── legacy-archive/    # Preserved previous static portfolio (index.html, style.css, script.js, assets/)
├── AGENTS.md          # Workspace engineering rules
└── PROJECT_GUIDELINES.md
```

## Tech Stack (`portfolio-3d/`)

- **Framework:** Next.js 16 (App Router) · React 19 · TypeScript
- **Styling & Icons:** Tailwind CSS v4 · Self-hosted `Inter` & `JetBrains Mono` · Lucide React
- **Motion:** Lenis smooth scroll + GSAP (`ScrollTrigger`, `@gsap/react`) + Framer Motion

## Local Development

```bash
cd portfolio-3d
npm install
npm run dev
```

Open http://localhost:3000 in your browser.

### Verification Scripts (`portfolio-3d/`)

```bash
npm run format:check
npm run typecheck
npm run lint
npm run build
```

## Deployment (Vercel)

Because the active Next.js project resides in `portfolio-3d/`, ensure Vercel **Project Settings → General → Root Directory** is set to `portfolio-3d`.

## Contact

- **Website:** https://www.naitiknigotiya.xyz/
- **Email:** nigotiyanaitik@gmail.com
- **GitHub:** https://github.com/NaitikNigotiya
- **LinkedIn:** https://www.linkedin.com/in/naitik-nigotiya
