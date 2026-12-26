# Project Guidelines — 3D Scroll Portfolio Environment

This document defines the technical architecture, installed stack, agent/skill orchestration, MCP integrations, and quality standards for the `portfolio-3d/` workspace.

---

## 1. Workspace Layout

Existing legacy portfolio files (`legacy-archive/index.html`, `legacy-archive/style.css`, `legacy-archive/script.js`, `legacy-archive/assets/`) are archived under `legacy-archive/`. Active Next.js App Router development lives inside `portfolio-3d/`:

```text
portfolio/
├── legacy-archive/                             # Archived legacy static portfolio (index.html, style.css, script.js, assets/)
├── AGENTS.md                                   # Workspace-level Antigravity agent rules
├── PROJECT_GUIDELINES.md                       # Architectural & tooling standards (this file)
├── README.md                                   # Repository overview & Vercel root setup
├── .agent/skills/impeccable/                   # Local AI design reviewer skill (gitignored)
├── .agents/                                    # Local AI agent definitions & skills (gitignored)
└── portfolio-3d/                               # Next.js App Router + TS + Tailwind v4 project
    ├── next.config.ts
    ├── package.json
    ├── postcss.config.mjs
    ├── tsconfig.json
    ├── eslint.config.mjs / .prettierrc / .prettierignore
    ├── public/
    │   ├── hdri/                               # CC0 .hdr / .exr environment maps
    │   ├── images/                             # Local portfolio imagery copied from root assets/
    │   └── models/                             # Optimized runtime .glb models
    └── src/
        ├── app/                                # Next.js App Router layout, routes & globals.css
        ├── data/                               # Typed projects, stack, certificates & profile
        ├── canvas/                             # <Canvas> root, lights, <Environment>, Effects
        ├── components/                         # React UI sections & 3D scene modules
        ├── hooks/                              # Lenis + ScrollTrigger, reduced-motion hooks
        ├── shaders/                            # WebGL2 GLSL vertex/fragment shaders
        ├── lib/                                # Damping math, asset helpers, constants
        └── assets/
            ├── raw/                            # Unoptimized source 3D assets
            └── textures/                       # Texture sources
```

---

## 2. Technology Stack & Compatibility Locks (`portfolio-3d/`)

| Layer | Packages (Installed) | Notes / Compatibility Rules |
|---|---|---|
| **Core** | `next` (`16.5.3`), `react` (`19.3.1`), `react-dom` (`19.3.1`), `typescript` (`6.0.3`), `tailwindcss` (`4.3.5`), `@tailwindcss/postcss` (`4.3.5`), `lucide-react` (`1.96.0`) | `typescript` is pinned `< 6.1.0` (`~6.0.3`) to satisfy `typescript-eslint@8.77.0` and `eslint-config-next@16.5.3`. |
| **3D Rendering (WebGL2)** | `three` (`0.187.0`), `@types/three` (`0.187.0`), `@react-three/fiber` (`9.8.2`), `@react-three/drei` (`10.7.9`) | **WebGL2 primary.** `three` is pinned to `0.187.0` (`< 0.188.0`) to satisfy `postprocessing@6.39.6`. Set `transpilePackages: ['three']` in `next.config.ts`. |
| **Animation** | `gsap` (`3.15.1`, includes `gsap/ScrollTrigger`), `@gsap/react` (`2.1.2`), `lenis` (`1.3.32`), `framer-motion` (`15.0.3`) | Use `lenis`, never deprecated `@studio-freight/lenis`. Clean up GSAP animations with `useGSAP`. |
| **Cinematic Rendering** | `@react-three/postprocessing` (`3.2.2`), `postprocessing` (`6.39.6`) | Import `BlendFunction` and `ToneMappingMode` directly from `postprocessing`. |
| **Asset Optimization** | `@gltf-transform/cli` (`4.5.1`, includes `draco3dgltf`, `meshoptimizer`, `ktx-parse`) | `etc1s` / `uastc` KTX2 encoding requires KTX-Software `toktx` installed on system `PATH`. |
| **Dev & Debugging** | `leva` (`0.10.1`), `r3f-perf` (`7.2.3`), `eslint` (`10.17.0`), `eslint-config-next` (`16.5.3`), `prettier` (`3.10.3`) | Always wrap `<Leva />` and `<Perf />` in `process.env.NODE_ENV === 'development'`. See §6 for `r3f-perf` React 19 note. |

---

## 3. Integrated GitHub Agents & Skills

### Specialized Subagents (`.agents/agents/`)
Adapted from `skinnye/3d-web-pack` (MIT License) for Antigravity's `.agents/agents/` schema, WebGL2 primary rendering, and React 19 / R3F v9 / `lenis`:
- `threejs-architect.md` — System planning, scene graph design, FPS/memory budgets (plan-only).
- `r3f-engineer.md` — R3F v9, drei v10, PBR lighting, `<Environment>`, compressed GLB integration.
- `shader-artist.md` — WebGL2 GLSL shaders, `onBeforeCompile`, custom postprocessing passes.
- `motion-choreographer.md` — `Lenis` + `GSAP ScrollTrigger` + `useGSAP` camera & DOM choreography.
- `webgl-perf-auditor.md` — `renderer.info`, instancing, LOD, overdraw, memory disposal, profiling.
- `asset-pipeline-engineer.md` — `@gltf-transform/cli`, Draco, Meshopt, KTX2, WebP, Poly Haven HDRIs.

### Newly Integrated Skills (`.agents/skills/`)
- **From `skinnye/3d-web-pack` (MIT)**: `scaffold-3d-site`, `optimize-3d-assets`, `add-postprocessing`, `scroll-3d-scene`.
- **From `tsogjavklann/awwwards-3d` (MIT)**: `awwwards-3d` + full `references/` (`ARCHITECTURE.md`, `PATTERNS.md`, `PROCEDURAL_GEOMETRY.md`, `POST_PROCESSING.md`, `SHADERS.md`, `TRANSITIONS.md`, `BLENDER_PIPELINE.md`, `ANTI_PATTERNS.md`) and optional `scripts/export_glb.py`. Adapted to `portfolio-3d/` so it **never** forces single-file HTML, `three@0.170.0`, or dropping `@react-three/postprocessing`.
- **From `heydamir/unslop` (CC-BY-4.0, credit: Damir Sokolovsky)**: `unslop` (9-pass UI audit and redline cleanup skill + `references/` + Playwright/ffmpeg story utilities).
- **Previously Installed Website Skills (93 skills)**: `frontend-design`, `design-taste-frontend`, `impeccable` (in `.agent/skills/impeccable/`), `ui-ux-pro-max` pack (7), `greensock/gsap-skills` (8), `emilkowalski/skills` web subset (21), `cloudai-x/threejs-skills` (18), and curated `MengTo/Skills` web/motion/3D/anti-slop subset (36).

### Conflict-Resolution Rules
1. **Tech versions & build mode**: `portfolio-3d/package.json` is the single source of truth; ignore conflicting pinned versions or CDN/single-file directives in reference skills.
2. **Scroll synchronization**: `Lenis` + `GSAP ScrollTrigger` is the primary scroll authority for hybrid DOM + 3D pages; only use `@react-three/drei` `<ScrollControls>` if building an isolated full-canvas virtual track without DOM scrolling.
3. **UI review**: Use `impeccable` or `unslop` as the primary refinement pass (and `no-ai-design-slop` / `audit-ai-design-slop` as quick checks) — do not chain conflicting full-page rewrites blindly.

---

## 4. Reference Repositories (Technical Patterns Only)
- `14islands/r3f-scroll-rig` — Single persistent `<GlobalCanvas />` + DOM-tracked proxy elements (`ScrollScene` / `ViewportScrollScene`) + `ResizeObserver` / `IntersectionObserver` discipline.
- `Alex-DG/r3f-gsap-scrolltrigger-vite` — Clean `src/canvas/` vs `src/dom/` separation, custom shader folders, and ScrollTrigger timeline hooks in Vite.
- `donmccurdy/glTF-Transform` — Reproducible glTF 2.0 optimization pipeline (`dedup`, `prune`, `weld`, `draco`, `meshopt`, `resize`, `webp`, `uastc`, `etc1s`).
- `theatre-js/theatre` — Keyframe / sequence orchestration concepts (reference only; not installed unless needed later).

---

## 5. MCP Server Integrations
All three servers are configured in `~/.gemini/config/mcp_config.json`:
- **Context7 (`@upstash/context7-mcp`)**: Active and verified. Always resolve and query up-to-date docs for R3F, drei, Three.js, GSAP, Lenis, Tailwind v4, and postprocessing before writing feature code.
- **Playwright MCP (`@playwright/mcp@latest`)**: Active and verified. Use to verify rendered desktop/mobile viewports, WebGL canvas output, scroll behavior, reduced-motion mode, and zero console errors.
- **R3F MCP (`r3f-mcp-server --port 3333`)**: Configured in `mcp_config.json` and launches cleanly via `npx`, but requires enabling in Antigravity's **Additional Options (...) > MCP Servers** panel to appear in active session tools, plus wrapping the `<Canvas>` contents in `<MCPProvider port={3333}>` (from the `r3f-mcp` client package) when ready to inspect live scenes.

---

## 6. Architectural & Coding Standards
1. **Strict TypeScript**: `strict: true`, `noUnusedLocals`, `noUnusedParameters`, `verbatimModuleSyntax`. Run `npm run typecheck` and `npm run lint` before completing work.
2. **Rendering & Tone Mapping**: WebGL2, `dpr={[1, 2]}`, `ACESFilmicToneMapping`, `SRGBColorSpace`, `<Suspense>` boundaries around async HDRIs and models.
3. **Framerate-Independent Motion**: All damping/lerp in `useFrame((_, delta) => ...)` must scale with `delta` (`1 - Math.pow(1 - ease, delta * 60)`). Zero object allocations inside `useFrame`.
4. **Asset Budgets**: Source files stay in `src/assets/raw/`; shipped runtime `.glb` files in `public/models/` should use Draco/Meshopt compression and resized/compressed textures; target `< 100` draw calls and 60fps desktop / 30fps+ mobile.
5. **Known Dependency Caveat (`r3f-perf`)**: `r3f-perf@7.2.3` declares `@react-three/drei@^9.103.0` internally (nested under `node_modules/r3f-perf/node_modules/@react-three/drei`), which emits an `ERESOLVE` peer warning under React 19 during `npm install`. Guard `<Perf />` behind `process.env.NODE_ENV === 'development'` and test runtime behavior once the first `<Canvas>` mounts; `@react-three/drei`'s native `<Stats>` / `<StatsGl>` is the zero-conflict fallback if needed.
6. **External CLI Prerequisites (Optional Pipelines)**:
   - KTX2 encoding (`gltf-transform uastc` / `etc1s`) requires KTX-Software (`toktx`) on `PATH`.
   - `awwwards-3d/scripts/export_glb.py` requires Blender 4.0+ on `PATH`.
   - `unslop/scripts/story.mjs` story videos require `ffmpeg` on `PATH` and `playwright` Chromium.
