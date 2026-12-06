---
trigger: glob
globs: "*.astro, *.css, *.ts"
description: "Visual design tokens and UI rules for VTEN dark gothic streetwear storefront."
---

# VTEN Visual Design System

## Brand Identity
- Brand: VTEN (`vten.store`) — Dark gothic streetwear, EST. 2025, Bangladesh.
- Tagline: "WEAR THE FEAR."
- Tone: Raw, minimal, confident, nocturnal.

## Dynamic Background Spotlights (Per Product)
Each product in `src/data/products.json` defines a dark radial spotlight gradient that smoothly cross-fades when switching items:
- Obsidian (Black Graphic Tee): `#1E1E24` center glow -> `#09090B` edge
- Smoked Ash (White/Grey Drops): `#4A4A52` center glow -> `#141417` edge
- Blood Crimson (Red Rose Drop): `#5C1219` center glow -> `#160507` edge
- Deep Slate (Cross Sweatpants): `#272D38` center glow -> `#0B0D12` edge

## Typography & Currency
- Load only 2-3 lightweight Google Fonts:
  - Logo Mark Only: `UnifrakturMaguntia` (small gothic `Vten` mark).
  - Display / Headlines: `Oswald` (bold uppercase).
  - Body / UI / Prices: `Space Grotesk`.
- All prices use `৳` (BDT), e.g., `৳1,450`, with compare price struck through at 55% opacity.

## UI Surface Rules
- Desktop Navbar: Floating centered glass pill (`bg-white/10 backdrop-blur-md border border-white/15 rounded-full`), STRICTLY single-line (`whitespace-nowrap`). Active link = solid white pill with black text.
- Size Pills: Circular (`w-11 h-11 rounded-full`) for `M`, `L`, `XL`, `XXL`. Active = white fill, black text. Inactive = transparent with `border-white/30`.
- Primary CTA: High-contrast white pill button (`bg-white text-black rounded-full`).
- Garment Stage: Floating cutout with a blurred elliptical floor shadow underneath (`blur-2xl bg-black/60`) pulsing subtly in sync with the floating idle animation.
