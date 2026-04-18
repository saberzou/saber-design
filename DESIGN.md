# Saber Design System — Design Specification

> Complete design rules for building consistent interfaces.

---

## Philosophy

### Content over decoration
Every design decision serves the content, not the designer's ego. Visual elements that don't clarify or support the message are removed.

### Monochrome-first
Grayscale carries 95% of the design. Color (#097fe8) is signal, not decoration — reserved exclusively for:
- Primary actions and CTAs
- Links and interactive text
- Active/selected states
- Status indicators (error, warning, success)

### Generous whitespace
Crowding content is the most common design mistake. Space is structure, not emptiness. When in doubt, add more space.

### Systematic, not artistic
Decisions are made once, documented, and followed consistently. This is a constraint system, not an inspiration board. Creativity emerges from constraints.

### 4px grid
All spacing, sizing, and positioning aligns to a 4px base grid. No arbitrary values.

---

## Grid System

### Layout specs
| Property | Value |
|----------|-------|
| Columns | 12 |
| Gutter | 24px |
| Max width | 1200px |
| Wide max | 1440px |
| Narrow (prose) | 720px |

### Responsive breakpoints
| Breakpoint | Width | Behavior |
|------------|-------|----------|
| Mobile | < 640px | Single column, 16px gutters |
| Tablet | 640–1024px | Adjusted columns, 20px gutters |
| Desktop | > 1024px | Full 12-column grid, 24px gutters |

### Container usage
```
.container         — Default max-width 1200px
.container-wide    — Full bleed to 1440px
.container-narrow  — Reading width 720px
```

---

## Color

### Light mode palette
| Token | Value | Usage |
|-------|-------|-------|
| text-primary | #000000 | Body text, headings |
| text-secondary | #31302e | Supporting text, labels |
| text-tertiary | #a39e98 | Disabled, captions, placeholders |
| bg-primary | #ffffff | Page background |
| bg-secondary | #f6f5f4 | Cards, sidebars |
| bg-tertiary | #edeceb | Hover states, wells |
| accent | #097fe8 | CTAs, links, active states |
| accent-hover | #0075de | Hover on accent elements |
| accent-light | #62aef0 | Focus states, subtle highlights |
| border | #e0deda | Default borders |
| border-strong | #d0cdc7 | Emphasized borders |

### Dark mode palette
Dark mode is **tuned**, not inverted. Values are carefully adjusted for perceived brightness.

| Token | Value | Usage |
|-------|-------|-------|
| text-primary | #ffffffeb | Body text (slightly translucent for reduced glare) |
| text-secondary | #ffffff99 | Supporting text |
| text-tertiary | #ffffff52 | Disabled, captions |
| bg-primary | #191919 | Page background |
| bg-secondary | #222222 | Cards, sidebars |
| bg-tertiary | #2a2a2a | Hover states |
| accent | #4da3f0 | Slightly brighter for dark visibility |
| accent-hover | #62aef0 | Hover state |
| accent-light | #1a3a5c | Subtle backgrounds |
| border | #333333 | Default borders |
| border-strong | #444444 | Emphasized borders |

### When to use accent
✅ **Use accent for:**
- Primary buttons
- Links in text
- Active navigation items
- Selected states
- Progress indicators
- Error/warning/success status (their own colors)

❌ **Never use accent for:**
- Decorative elements
- Icons that aren't interactive
- Background fills for non-interactive content
- Headlines (except marketing moments)

---

## Typography

### Font families
| Role | Font | Fallback |
|------|------|----------|
| Display/H1/H2 | Archivo Black | Arial Black, sans-serif |
| Body/UI | Inter | -apple-system, Segoe UI, sans-serif |
| Code | JetBrains Mono | Fira Code, Cascadia Code, monospace |

### Type scale
| Style | Size | Line-height | Weight | Letter-spacing |
|-------|------|-------------|--------|----------------|
| Display | 48px | 1.2 | 900 | -0.5px |
| H1 | 36px | 1.2 | 900 | -0.3px |
| H2 | 28px | 1.25 | 900 | -0.2px |
| H3 | 22px | 1.3 | 700 | 0 |
| H4 | 18px | 1.35 | 600 | 0 |
| Body | 16px | 1.5 | 400 | 0 |
| Body-sm | 14px | 1.5 | 400 | 0 |
| Label | 14px | 1.4 | 500 | 0.1px |
| Caption | 12px | 1.3 | 500 | 0 |
| Code | 14px | 1.5 | 400 | 0 |

### Typography rules
- **Archivo Black** is used for Display, H1, H2 only. It creates impact at large sizes.
- **Inter** is used for everything else. It reads beautifully at all sizes.
- **Never mix font weights arbitrarily.** Use only: 400, 500, 600, 700.
- **Letter-spacing tightens as size increases.** Large headlines get negative tracking. Small text stays neutral or slightly positive.
- **Line-height is inversely proportional to size.** Large headlines are tight (1.2). Body text is comfortable (1.5).

---

## Spacing

### Spacing scale (4px base)
| Token | Value | Usage |
|-------|-------|-------|
| space-1 | 4px | Icon gaps, tight inline elements |
| space-2 | 8px | Button padding-y, small gaps |
| space-3 | 12px | Input padding, tight card padding |
| space-4 | 16px | Standard padding, form spacing |
| space-6 | 24px | Card padding, grid gutters |
| space-8 | 32px | Section sub-spacing |
| space-12 | 48px | Section spacing (mobile) |
| space-16 | 64px | Section spacing (desktop) |
| space-24 | 96px | Page-level spacing, hero sections |

### Spacing patterns
| Context | Value |
|---------|-------|
| Section spacing (desktop) | 48–96px |
| Section spacing (mobile) | 32–48px |
| Component internal | 16–24px |
| Element gaps | 8–12px |
| Text block margin-bottom | 16px |
| Heading margin-top | 24–48px |
| Heading margin-bottom | 8–16px |

---

## Components

### Cards
Cards use **shadows over borders** for depth.

| Variant | Shadow | Usage |
|---------|--------|-------|
| Default | shadow-sm | Standard cards |
| Elevated | shadow-md | Featured content, modals |
| Flat | none (bg-secondary) | Grouped lists, inactive panels |

**Card specs:**
- Padding: 24px (space-6)
- Border radius: 8px (radius-md) or 12px (radius-lg) for elevated
- Background: bg-primary or bg-secondary

### Buttons
Three variants, consistent height system.

| Variant | Background | Border | Text |
|---------|------------|--------|------|
| Primary | accent | none | white |
| Secondary | transparent | border-default | text-primary |
| Ghost | transparent | none | accent |

**Button sizes:**
| Size | Height | Padding-x | Font |
|------|--------|-----------|------|
| sm | 32px | 12px | 12px medium |
| md (default) | 40px | 16px | 14px medium |
| lg | 48px | 24px | 16px medium |

### Inputs
**Border style:** Full border or border-bottom only. Never both.

**Focus state:**
- Border color changes to accent
- Optional: 3px accent-colored focus ring (shadow-focus)
- Never remove default focus outline without replacement

**Input sizes:**
| Size | Height | Padding | Font |
|------|--------|---------|------|
| sm | 32px | 8px 12px | 14px |
| md (default) | 40px | 10px 12px | 16px |
| lg | 48px | 12px 16px | 16px |

### Navigation
- Clean, consistent spacing
- Active state uses accent background (subtle) + accent text
- Hover state uses bg-tertiary
- Height: 56px for top nav

---

## Shadows & Elevation

Prefer shadows over borders to create depth and separation.

| Token | Value | Usage |
|-------|-------|-------|
| shadow-sm | 0 1px 2px rgba(0,0,0,0.04), 0 1px 4px rgba(0,0,0,0.04) | Cards, subtle lift |
| shadow-md | 0 2px 8px rgba(0,0,0,0.06), 0 4px 16px rgba(0,0,0,0.04) | Elevated cards, dropdowns |
| shadow-lg | 0 8px 24px rgba(0,0,0,0.08), 0 16px 48px rgba(0,0,0,0.06) | Modals, popovers |

---

## Animation

### Timing defaults
| Property | Value |
|----------|-------|
| Duration (default) | 200ms |
| Duration (fast) | 100ms |
| Duration (slow) | 350ms |
| Easing | ease-out (cubic-bezier 0.16, 1, 0.3, 1) |

### Animation principles
- Animations are **subtle and functional**, never decorative
- Use for: state changes, focus indicators, loading states
- Respect `prefers-reduced-motion`
- Never animate layout properties (width, height, top, left) — use transform

---

## Do's and Don'ts

### Do ✅
1. **Use generous whitespace** — crowding is the enemy
2. **Stick to the 4px grid** — no arbitrary values
3. **Use shadows for depth** — not borders
4. **Reserve accent color for interactive elements** — CTAs, links, active states
5. **Use Archivo Black sparingly** — Display, H1, H2 only
6. **Test in both light and dark mode** — dark is tuned, not inverted
7. **Maintain hierarchy with size and weight** — not color
8. **Use the full spacing scale** — 48–96px for sections, 8–12px for element gaps

### Don't ❌
1. **Don't use color for decoration** — color is signal only
2. **Don't use borders where shadows work better** — avoid "border soup"
3. **Don't mix font weights arbitrarily** — 400, 500, 600, 700 only
4. **Don't use Archivo Black for body text or small headings** — illegible at small sizes
5. **Don't place text directly on accent backgrounds without contrast check** — always use accent-contrast text
6. **Don't forget dark mode** — test all designs in both themes
7. **Don't animate layout properties** — use transform and opacity only
8. **Don't use arbitrary values** — stick to the token system

---

## File Organization

```
saber-design/
├── tokens/           — JSON token source of truth
├── css/              — Compiled CSS output
├── README.md         — Quick start guide
├── DESIGN.md         — This file
└── preview.html      — Visual reference
```

---

*Last updated: 2026-04-18 | Version 1.0.0*
