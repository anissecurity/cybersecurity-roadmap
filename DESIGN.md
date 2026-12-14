# AnisSecurity Web Design

## Brand

- **Name:** AnisSecurity
- **Purpose:** Help curious beginners build practical cybersecurity skills and learn to protect people and systems responsibly.
- **Voice:** Clear, encouraging, grounded, and respectful. Explain jargon; never promise a job or a shortcut.
- **Signature idea:** A living network globe and a tactile 3D learning path represent curiosity growing into a connected, protective skill set.

## Visual system

The site pairs a quiet near-black foundation with acid-lime signals and restrained warm-amber highlights. The palette is inspired by the server-room photograph; color marks focus and progress rather than decorating every surface.

| Role | Token | Value |
|---|---|---|
| Page background | `--bg` | `#070b0d` |
| Raised surface | `--bg-soft` | `#0b1112` |
| Panel | `--panel-solid` | `#101714` |
| Primary text | `--text` | `#f3f4eb` |
| Secondary text | `--muted` | `#a9b5b0` |
| Signal / focus | `--signal` | `#c7ff50` |
| Supporting mint | `--mint` | `#8edbc2` |
| Warm highlight | `--amber` | `#dfa668` |

`styles.css` defines the live CSS variables and aliases for earlier theme names. [`design-tokens.json`](design-tokens.json) records the core palette, type, spacing, motion, and breakpoints for future changes.

## Logo and ownership

The shield-and-A monogram in [`assets/logo.svg`](assets/logo.svg) is the AnisSecurity mark. Use it with the `ANISSECURITY` wordmark and keep its clear space; don't recolor the lime/amber edge without updating the site tokens.

The site is created by AnisSecurity. Copyright © 2026 AnisSecurity. All rights reserved. The server-room photograph is separately credited in [`assets/IMAGE-CREDITS.md`](assets/IMAGE-CREDITS.md).

## Interaction and accessibility

- The 3D network globe is drawn in a dependency-free canvas and responds gently to pointer movement.
- Roadmap milestones tilt subtly with a fine pointer and connect into a single path; each phase ends with a concrete, confidence-building outcome.
- The globe pauses when it leaves the viewport or the browser tab is hidden. Reduced-motion preferences and lower-power devices receive a still render.
- Roadmap checkmarks are buttons, keyboard-operable, and saved only in the visitor's browser storage. Reset removes the saved state.
- Keep landmarks, heading order, visible focus, adequate contrast, descriptive names, and reduced-motion behavior intact when changing the page.
- At narrow widths, navigation can scroll horizontally and content becomes a single-column reading flow.
