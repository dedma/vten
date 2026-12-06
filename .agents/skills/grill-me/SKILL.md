---
name: "grill-me"
description: "Relentless pre-build architecture and UX interview for VTEN. Activate ONLY when the user explicitly asks to be grilled, invokes grill-me, or asks to stress-test a feature or plan before writing code."
---

# VTEN Grill-Me — Pre-Build Feature & Architecture Stress-Test

## 1. Purpose & Activation Rule
- Activate **only** when the user explicitly invokes it (e.g., `"grill me"`, `"use grill-me"`, or asks to stress-test a feature/plan before coding).
- **Never** auto-trigger on small visual tweaks, CSS polish, copy edits, or quick bug fixes.
- Do not write or edit application code while interviewing; only transition to editing after completing the Exit Condition.

## 2. Codebase First, Questions Second
- Before asking the user anything, read and verify the relevant project files (`AGENTS.md`, `src/data/products.json`, `src/pages/*`, `src/layouts/*`, `src/components/*`).
- Never ask the user a question whose answer is already established in the codebase, data schema, or locked VTEN rules.

## 3. Relentless Structured Interview (Before Writing Any Code)
- Walk through every unresolved branch of the proposed feature until zero ambiguity remains:
  - **UX & Interaction Flows:** entry points, state transitions, modal/drawer stacking, keyboard (`Esc`), empty/error states, and dismissal rules.
  - **Edge Cases & Failure Modes:** missing assets, sold-out/disabled options, pointer vs. touch separation (`gsap.matchMedia()`), rapid hover/click transitions.
  - **Mobile & Responsive Behavior:** viewport sizing (`min-h-dvh`), `overflow-x-hidden`, `44px × 44px` (`min-h-11 min-w-11`) tap targets, and touch-safe alternatives to desktop hover/tilt.
  - **Data Schema & Persistence:** impacts to `src/data/products.json`, existing `localStorage` keys/shapes, and custom DOM sync events across all routes.
  - **Performance & GPU Budget:** shader complexity, image loading, `transform`/`opacity`-only motion, and animation loop cleanup.
- Ask **1 to 3 sharp, high-impact questions per turn** (never dump a 10–15 question wall).
- Include your **recommended default answer** for every question so the user can quickly accept or override it.
- Challenge vague requirements, hidden failure modes, and scope creep politely but directly.

## 4. Locked VTEN Architecture (Do NOT Re-Question Unless Explicitly Asked)
- **Stack & Guardrails (`AGENTS.md`):** Astro static output, Tailwind CSS, GSAP (`gsap`), vanilla Three.js (`three`), plain JS/TS inside Astro `<script>` tags, inline SVGs only; never install React, Vue, Next.js, Framer Motion, Shadcn, or icon libraries, and ask before installing any npm package.
- **Locked Hero Files:** `src/pages/index.astro` and `src/components/Hero3DStage.astro` are locked.
- **Photographic Realism:** Keep garment PNGs completely raw (`SRGBColorSpace` untouched—never lift blacks or apply fake rim/bump shaders; keep the top ~11% hanger-hook shadow region masked out). Separate dark garments using backdrop/spotlight lighting only.
- **Sizing, Currency & Naming:** Sizes are strictly `M`, `L`, `XL` (never `XXL`). Pricing is always `৳` BDT (Dhaka, Bangladesh). Shopping container naming is strictly **"Cart"** (never "Bag").
- **WebGL / 3D Guardrails:** Cap `devicePixelRatio` at `<= 1.5`, clamp frame delta (`dt <= 0.033`), and pause or stop animation loops when offscreen or closed.

## 5. Exit Condition (Handoff to Build)
- Once every decision branch is resolved, output a tight, concrete **Implementation Spec** covering:
  1. Agreed behavior, UX flows, edge cases, and mobile handling.
  2. Exact files to create or modify (and locked files left untouched).
  3. Concrete verification checks (`npm run build`, DOM/state sync checks, desktop + mobile checks).
- Wait for explicit user confirmation (`"go"`, `"build it"`, or equivalent) before making any code edits.
