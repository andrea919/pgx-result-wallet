---
paths: ["src/components/**", "src/pages/**", "src/**/*.css", "src/**/*.jsx", "src/**/*.tsx", "index.html", "tailwind.config.*"]
---

# Rules for UI code

These apply to all screen code, including work done with the Impeccable plugin. When Impeccable's defaults disagree with this project, the project wins, in this order: `CLAUDE.md`, then `PRODUCT.md`, then `DESIGN.md`, then Impeccable.

- Follow `DESIGN.md`. Its "Fixed" items need the team's OK to change. Layout, spacing and states are open to proposals, with the reason stated.
- The mockups in `docs/design/mockups/` are the visual reference. Their wording is sample text, not final.
- No medical wording in components. Every explanation, label and safety message comes from `src/data/`.
- Never green, check marks or "all clear" styling for any result. Red only for "relevant". Never color alone: icon and written label too.
- No dose numbers, and no buttons or wording that tell the user to take, stop or switch a medicine.
- "Typical response expected" and "not in this demo" cards always show their not-safe line. "No data" and "not in this demo" keep separate icons and labels.
- Keep the made-up data, student prototype and not medical advice notices visible on every surface (wording from `src/data/`).
- Made-up patients only, with fake names and no realistic personal details. No Admera Health name, logo or colors.
- Nothing loaded from outside the app: no web fonts (Atkinson Hyperlegible is bundled), icon CDNs, analytics, embeds or remote images.
- No animation or moving content in the demo or the summary, apart from the short upload confirmation. Website motion follows `motion.md`.
- Keyboard works everywhere, with a visible focus outline. Every field has a label. Contrast at least 4.5:1.
- Keep components small and plain. We must be able to explain every line in the presentation. Comment anything non-obvious.
- Check at phone and laptop width, and the summary in print preview, before calling a screen done.
