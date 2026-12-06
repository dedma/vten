---
name: "add-product-drop"
description: "Use when adding or replacing VTEN clothing product photos in public/images/drops, updating prices or sizes, or adjusting a drop's background spotlight theme in src/data/products.json."
---

# Add or Update a VTEN Product Drop

## Steps
1. Verify each new image in `public/images/drops/` has a transparent background (`.webp` preferred, `.png` fallback) and is under 200KB.
2. Assign a dark radial spotlight theme (`bgCenter` and `bgEdge`) matching the garment's accent color while keeping white text readable.
3. Update `src/data/products.json` with:
   - `id`, `name`, `category` (`tees` | `bottoms` | `sets`), `headline`, `tagline`, `description`
   - `price` and `comparePrice` (numbers in BDT)
   - `sizes` (e.g. `["M", "L", "XL", "XXL"]`)
   - `frontImage`, `backImage` (optional)
   - `theme`: `{ "bgCenter": "#hex", "bgEdge": "#hex" }`
4. Run the local dev server and check both PC and mobile views so the cutout scales cleanly without clipping.
