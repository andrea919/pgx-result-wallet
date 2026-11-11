---
paths: ["src/pages/**", "src/site/**", "src/components/SiteLayout.tsx", "src/**/*.css", "package.json"]
---

# Rules for motion and 3D on the website

The website may move: a 3D object pinned in the middle while short chapters scroll past (the reference is hq60next.com). The demo and the printed summary stay still. These rules apply with the GSAP and three.js skills in `.claude/skills/`. When a skill and this file disagree, this file wins, then `CLAUDE.md`, `PRODUCT.md`, `DESIGN.md`.

Status: agreed Nov 11, 2026 (Andrea; Chris reviews in the pull request). `DESIGN.md` and `PRODUCT.md` were updated to match.

## Where motion is allowed

- Website pages only. The demo screens, the result card and the doctor summary have no motion, apart from the short upload confirmation.
- Motion explains, it never decorates for its own sake. Each chapter shows one idea: genes, a medicine, the result card, the summary.

## Libraries

- `three` (plain, no React wrapper: fewer parts to explain), `gsap` with ScrollTrigger and `@gsap/react`, installed from npm and bundled with the app.
- Never load a script, model, texture, environment map or font from another site at runtime. Every 3D asset lives in the repo. The skills' CDN examples do not apply here.
- Each new dependency gets one line in its pull request saying why it is needed.

## Everyone can still read it

- All meaning is in normal HTML text: headings, short paragraphs, links. The 3D canvas is decoration for screen readers (`aria-hidden="true"`) and is never the only place a fact appears.
- `prefers-reduced-motion: reduce`: no scroll-scrubbed or self-running animation. Each chapter shows its finished state, still. GSAP only watches the scroll, so this is handled where the motion is: a `prefers-reduced-motion` check for the helix and `motion-reduce:` classes for the panels. If GSAP ever animates something itself, use `gsap.matchMedia()`.
- No WebGL, or a slow device: show a still picture of the object instead of the canvas. The page works and reads the same without it.
- Native scrolling only: no scroll-jacking, no forced snapping, no hidden scroll bars. Keyboard users can tab through every link while sections are pinned.
- Nothing flashes more than three times a second.

## The same design rules, in 3D

- Colors from `DESIGN.md` only. The object is pine and neutrals. Red only for "relevant", and never green for a good result.
- A result shown on the object always has its label and icon too, as on the card. "Typical response expected" never appears without the not-safe line nearby.
- Short text: one headline and one or two lines per chapter. Every number traces to `docs/research/sources.md`.
- The "student prototype, not medical advice, made-up data" notice stays visible in the footer of every page.

## Speed

- Load the 3D code only on the page that uses it (a lazy import), so the demo stays light.
- Cap the pixel ratio at 2, stop rendering when the canvas is off screen or the tab is hidden, and keep the scene simple on phones.
- Check the build size of the 3D chunk in the pull request.
