# VTEN Showcase Website — Blueprint

## 1. Dark Gothic 3D WebGL Rail Hero (`Hero3DStage.astro`, `min-h-dvh`, `overflow-x-hidden`)
Single unified Three.js WebGL2 scene (`devicePixelRatio <= 1.5`, auto-paused via `IntersectionObserver`) rendering all 5 VTEN garments on rippling 3D cloth planes along a real 3D sagging gunmetal cable in front of our moving liquid-chrome + halftone backplane.

### Top Bar & 3D Atmosphere
- **Full-Width Top Bar (`w-full px-6 md:px-10 lg:px-12`):** Far-left gothic `Vten + VTEN` lockup | Center single-line glass pill (`DROPS`, `CATALOG`, `REVIEWS`, `SIZE CHART`) | Far-right Search/Catalog jump, Bag icon + live count, and WhatsApp quick icon (compact logo + Bag + Hamburger menu on `< 1024px`).
- **Liquid-Chrome Backplane + Volumetric Light Tube + Film Grain:** Oversized 3D liquid-chrome + halftone shader backplane (`z = -4.4`, `uTint` smoothly lerped to hovered/inspected drop), glowing 3D fluorescent light tube with ceiling cords, `AdditiveBlending` downward volumetric spotlight cone, and a static 35mm grain overlay (`opacity: 0.04`, `mix-blend-overlay`).

### 3D Steel Cable & 5 Rippling Cloth Meshes (`drop-1-front.png`–`drop-5-front.png`)
- **3D Gunmetal Cable (`TubeGeometry` + `QuadraticBezierCurve3`):** Real 3D sagging steel wire (`y` curve across `[-9, +9]`) with metallic specular highlight directly beneath the center fluorescent tube.
- **5 Subdivided 3D Cloth Planes (`PlaneGeometry(w, h, 36, 48)`):** Anchored via per-PNG `hookSaddlePct` (`[7.21, 8.92, 4.17, 5.88, 4.19]%`) so hooks physically meet the 3D wire while heavy-cotton vertex ripples flow toward the lower hem, paired with soft directional drop-shadow planes behind each garment (`-Z`), top-down spotlight falloff, and distance exposure grading (`0.72` outer, `0.81` inner cotton, `0.94` center).
- **Parallax, Raycaster Hover & GSAP 3D Camera Flight (`0.9s`, `power3.inOut`):** Idle mouse eases `PerspectiveCamera` parallax (`±0.45 X`, `±0.20 Y`); mobile touch swipe pans horizontally across all 5 garments. Hovering (`THREE.Raycaster`) brings the shirt forward in `+Z`, ripples cotton under the cursor, and shifts shader tint. Clicking flies the 3D camera forward to frame the piece (`center` PC, `upper ~48%` Mobile), drifts/fades neighbors back in `-Z`, staggers borderless HTML details (`M–XXL`, `Size Chart`, `Add to Bag →`, `← Back` / `Esc`), and supports interactive `±22° Y / ±8° X` 3D inspect tilt.
- **Full-Width Bottom Editorial Lockup:** Far-left gothic `"The fear collection"` + `"Heavyweight 260-400 GSM obsidian streetwear forged in Dhaka."` + responsive desktop/mobile inspect hint, aligned cleanly with `Vten + VTEN` directly above it.

## 2. Below-the-Fold Sections & Overlays
1. **Drop Grid (`#catalog`):** Filter pills (`All`, `Tees`, `Bottoms`, `Sets`) + responsive product grid (`2 columns` mobile, `3 columns` PC). Clicking any card scrolls smoothly to the top and triggers the in-place stage zoom animation for that drop.
2. **Street Proof (`#reviews`):** Dark horizontal marquee of verified customer review cards.
3. **Minimal Footer:** `VTEN — EST. 2025 | DHAKA, BANGLADESH` + Instagram, Facebook, and WhatsApp links.
4. **Slide-Over Bag Drawer + Size Chart Modal:** Persistent bag state, `৳` subtotal, WhatsApp checkout, and oversized boxy measurement tables (`M–XXL`).
