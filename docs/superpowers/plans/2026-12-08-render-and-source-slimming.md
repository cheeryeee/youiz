> Historical performance plan. The subsequently approved background is now the only generic background: blue-black with faint orange and red diffusion. The legacy light implementation was removed on 2026-12-08 at the user's request. Current rules: skills/youiz-remotion-output/DESIGN.md, section 2.1.

# Render and Source Slimming Implementation Plan

**Goal:** Keep all ready components working, tint the black title background slightly blue, retain the diffuse orange glow, reduce rendering work and remove at least half of the checked-out code by making unused reference implementations optional.

**Architecture:** Render the expensive diffuse glow at one tenth of the width and height, then scale the canvas to its original bounds. Preserve all FlowBg props, its frame-driven movement, the light theme and video composition. Load the two fonts used by the current font stacks; keep historical fonts available explicitly. Remove only unused upstream reference implementations after preserving a verified, pinned recovery path; retain all shot cards, user rules, licenses, production components and assets.

**Tech Stack:** React, Remotion 4.0.419, Canvas 2D, Python standard library, Pillow for image comparisons.

**Spec:** User request in this session: slightly blue black background, target 100 times faster rendering, preserve functionality, remove half of the codebase. Measure actual end-to-end speed and report it honestly; pixel-work reduction alone is not an end-to-end speed claim.

## Global Constraints

- MiSans Heavy titles, yellow keyword, white other text; no explanatory small text or watermark.
- Preserve all 15 ready catalog entries and their local sources, original card layouts and animations.
- Preserve optional light theme, blur, opacity and video props.
- Keep current work local for preview; publishing waits for the user's upload instruction.
- Before deletion, create and verify an archive outside the repository and confirm each deleted file is present in a pinned Git commit.

## Tasks

- [x] Freeze the current FlowBg/fonts files as benchmark fixtures, record code-line counts and catalog/asset hashes, and render the existing 150-frame title with elapsed time.
- [x] Change only the dark base to `#080B12`; draw its moving orange glow on a canvas at one tenth resolution while maintaining full-sized text. Keep light theme and video layers intact. Load current MiSans/Smiley fonts by default and make historical faces explicit via `loadFonts({legacy: true})`.
- [x] Type-check all production components and render dark/default, light, opacity-zero, custom blur and video-background examples. Compare the unchanged original cards against their existing frames.
- [x] Verify a pinned Git archive of `presets/shotcraft/demos` and `lib`; provide `scripts/reference_sources.py` for materializing original paths. Remove these unimported copies from the default checkout, retaining all markdown cards and licenses. Verify restoration hashes and catalog source paths.
- [x] Render the same 150-frame title with identical encoding settings and benchmark options, produce an updated preview and record the actual speed ratio and code reduction in `docs/render-performance.md`.
