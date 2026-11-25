# Design System — Master

Source of truth for visual decisions. Page-specific overrides would live in `design-system/pages/<page>.md`.
Tokens live in `src/styles/tokens.css`. Components must reference tokens and never raw hex values.

## Direction
"Quiet precision": Linear/Vercel-style technical minimalism with restrained motion. Numbers, diagrams and links do the talking.
Avoid: purple/cyan "AI" gradients, neon glow, glassmorphism, gradient text, emoji icons.

## Color
| Token | Light | Dark |
|---|---|---|
| bg | #F8FAFC | #0B1120 |
| surface | #FFFFFF | #111827 |
| surface-2 | #F1F5F9 | #1A2234 |
| text | #0F172A | #E2E8F0 |
| text-muted | #475569 | #94A3B8 |
| border | #E2E8F0 | #1F2A3D |
| accent | #0F766E | #5FBFB3 |
| accent-soft | #CCEBE7 | #12302E |
| success / danger | #15803D / #B91C1C | #4ADE80 / #F87171 |

All text pairs must pass WCAG AA (4.5:1). This is enforced by `tests/a11y.spec.ts` in both themes.

## Typography
- Inter Variable for UI and prose. JetBrains Mono Variable for metrics, tags, code and eyebrows.
- Type scale (1.25 ratio): 13 / 14 / 16 (body, line height 1.65) / 18 / 20 / 25 / 31 / 39–56px (hero).
- Prose measure: 68ch max.

## Space and shape
- 4px base spacing: 4, 8, 12, 16, 24, 32, 48, 64, 96.
- Container: 1120px max, with 20px side padding on mobile and 32px on desktop.
- Radius: 8px on cards, 6px on buttons, full on chips. 1px borders instead of heavy shadows.
- Touch targets: 44×44px minimum.

## Motion
- Scroll reveal: fade plus a 10px rise over 320ms. Content stays visible without JS.
- Hover: 150–200ms, colour, border or a 2px lift only.
- Page transitions: native cross-document View Transitions. Project covers morph between the card and the case-study page.
- Hero network animation: CSS only, paused off-screen.
- `prefers-reduced-motion` disables all of the above.

## Charts
- Static SVG generated at build time. Baseline bars use `--chart-baseline` and result bars use `--accent`.
- Values are labelled on every bar, so colour is never the only cue. A screen-reader table is included.

## Icons
- Inline Lucide SVGs (`src/components/Icon.astro`), stroke 1.75, `aria-hidden` unless labelled.
