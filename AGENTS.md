# VTEN Storefront Pitch — Agent Architecture Rules

## Core Stack (Strict)
- Framework: Astro (static output) — ALREADY INSTALLED.
- Styling: Tailwind CSS — ALREADY INSTALLED.
- Motion: GSAP (`gsap`) & vanilla Three.js (`three`) — ALREADY INSTALLED.
- Interactivity: Plain JavaScript/TypeScript inside Astro `<script>` tags.
- DO NOT re-initialize Astro.
- DO NOT install React, Vue, React Three Fiber, Next.js, Framer Motion, Shadcn, or heavy icon libraries. Use inline SVGs for icons.

## Performance Rules
- Keep 3D WebGL inside a single unified Three.js canvas (`src/components/Hero3DStage.astro`, `devicePixelRatio <= 1.5`, paused via `IntersectionObserver` when scrolled off-screen). Avoid heavy `.glb` model loaders; use subdivided procedural cloth planes & lightweight custom GLSL shaders.
- Animate ONLY GPU-friendly properties (`transform`, `opacity`, CSS variables). Never animate `top`, `left`, `width`, or `height`.
- Keep all product data in `src/data/products.json` so real product cutouts can be swapped in later without touching component logic.

## Responsive Rules (PC + Mobile)
- Build mobile-first with Tailwind CSS (unprefixed classes for mobile, `md:` / `lg:` for tablet and PC).
- Use `min-h-dvh` (NOT `h-screen` or `100vh`) for the hero so mobile browser bars never cut off bottom buttons.
- Use `gsap.matchMedia()` to separate PC animations (`(min-width: 1024px)`) from Mobile animations (`(max-width: 1023px)`). Never run desktop mouse-hover tilt on touch screens.
- Enforce `overflow-x-hidden` on the page wrapper so 2.5D animations never trigger sideways scrolling on phones.
- Keep all mobile tap targets (buttons, arrows, size pills) at least `44px × 44px` (`min-h-11 min-w-11`).

## Working Style
- Build in small, focused steps. Never rewrite unrelated files.
- Ask before installing any new npm package.

- Reference media lives in `./refs/`.
- When calling `gemini-video` tools (`analyze_video_file` / `analyze_inline_video`), pass `model="gemini-4-hydrogen"` and use `fps=5` (or `fps=10` for fast Remotion cuts).
