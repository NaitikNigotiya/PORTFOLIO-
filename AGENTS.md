# Workspace Agent Instructions

## Workspace Boundaries
- **Preserve archived legacy static site:** `legacy-archive/index.html`, `legacy-archive/style.css`, `legacy-archive/script.js`, and `legacy-archive/assets/` hold the archived legacy static portfolio. Do not modify or delete them unless explicitly requested.
- **Active 3D project:** All Next.js (App Router), React, TypeScript, Tailwind CSS v4, Three.js / React Three Fiber, GSAP, Lenis, Framer Motion, Lucide React, and post-processing development lives inside `portfolio-3d/`.

## Mandatory Stack & Compatibility Guardrails
- **Rendering foundation:** Use **WebGL2** as the primary renderer (`three@0.187.0` + `@react-three/fiber` v9 + `@react-three/drei` v10 + `@react-three/postprocessing` v3 + `postprocessing` v6). Do not switch to `WebGPURenderer` unless explicitly instructed.
- **Version locks:**
  - Keep `three` and `@types/three` `< 0.188.0` (`0.187.0`) because `postprocessing@6.39.6` requires `three >= 0.168.0 < 0.188.0`.
  - Keep `typescript` `< 6.1.0` (`~6.0.3`) because `typescript-eslint@8.77.0` requires `typescript >= 4.8.4 < 6.1.0`.
  - Use the `lenis` package (`import Lenis from 'lenis'`), never deprecated `@studio-freight/lenis`.
- **Single scroll authority:** Synchronize `Lenis` (`lenis.on('scroll', ScrollTrigger.update)` + `gsap.ticker`) as the single source of truth for scroll. Disable CSS `scroll-behavior: smooth`, and never fight `Lenis` + `ScrollTrigger` with competing scroll handlers or `<ScrollControls>` on the same page.
- **Zero per-frame allocations / React re-renders:** Animate refs inside `useFrame((_, delta) => ...)` with framerate-independent damping (`1 - Math.pow(1 - ease, delta * 60)`). Never call `setState` inside `useFrame` or `ScrollTrigger.onUpdate`.
- **Accessibility:** Always implement a `prefers-reduced-motion: reduce` path that disables scroll-scrub inertia and continuous decorative motion.
- **Environment & materials:** Never ship `metalness > 0` or transmissive `MeshPhysicalMaterial` without an HDRI `<Environment>` (or `RoomEnvironment` fallback) and ACES Filmic tone mapping.

## Subagents & Skills Governance (Portfolio 3D)
- **Active 3D project guidelines:** Use ONLY the approved portfolio build skills when working on the 3D Swiss Design architectural monograph inside `portfolio-3d/`:
    - Layout/Taste: `build-awwwards-quality-sites`, `framed-grid-layout`, `editorial-portfolio-chapters`, `design-system`, `no-ai-design-slop`, `design-taste-frontend`, `fix-layout-shift`
    - Motion/Typography: `cinematic-gsap-lenis-motion-system`, `gsap-react`, `gsap-scrolltrigger`, `gsap-timeline`, `cinematic-scroll-storytelling`, `scroll-progress-timeline`, `scroll-scrubbed-word-reveal`, `staggered-word-reveal`, `masked-reveal`
    - 3D/Controls: `build-threejs-scroll-worlds`, `threejs-react-three-fiber`, `threejs-lighting`, `threejs-materials`, `threejs-interaction`, `threejs-performance`
    - Audit/Polish: `beautiful-shadows`, `optimize-web-animations`, `review-animations`, `mobile-native`
  - **Explicit Exclusions:** Do NOT use `gooey-blob-system`, `refract-liquid-glass`, `refract-rain-glass`, `rain-on-controls`, `pointer-trail-emitter`, or `dither-background`.
  - **Framework note:** `portfolio-3d/` runs Next.js App Router (`src/app/`); gate client-only R3F, GSAP, Lenis, and debug helpers (`<Leva />`, `r3f-perf` / `<StatsGl>`) behind `'use client'` and `process.env.NODE_ENV === 'development'`.
- **MCP tooling:** Query `context7` before writing non-trivial library code; verify desktop/mobile rendering and console cleanliness with `playwright`; use `r3f-mcp` for live `<Canvas>` inspection when enabled in Antigravity and paired with `<MCPProvider>`.
