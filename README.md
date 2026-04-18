# Saber Design System

Personal design system for Saber Zou, Design Team Lead at Microsoft.  
Monochrome-first. Systematic over artistic. Built for daily reference.

---

## Philosophy

**Content over decoration.** Every design decision serves the content, not the designer's ego.

**Systematic, not artistic.** Decisions are made once, documented, and followed consistently. This is a constraint system, not an inspiration board.

**Generous whitespace.** Crowding content is the most common mistake. Space is structure.

**Color as signal.** Monochrome carries the design. Color — one accent (#097fe8) — is reserved for interaction and status, never decoration.

---

## Quick Start

### 1. Import fonts

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Archivo+Black&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
```

### 2. Import CSS

```html
<!-- Tokens as CSS variables -->
<link rel="stylesheet" href="css/variables.css">
<!-- Utility classes -->
<link rel="stylesheet" href="css/utilities.css">
```

### 3. Basic usage

```html
<body>
  <h1 class="text-h1">Page Title</h1>
  <p class="text-body">Body text with default styling.</p>

  <div class="card">
    <h3 class="text-h3">Card Title</h3>
    <p class="text-body-sm">Secondary content.</p>
    <button class="btn btn-primary">Action</button>
  </div>
</body>
```

### 4. Dark mode

```html
<!-- Manual dark mode -->
<html data-theme="dark">

<!-- Respects system preference automatically (no attribute needed) -->
```

### 5. Tailwind v4

```js
// tailwind.config.js
import saberPreset from './css/tailwind-preset.js'
export default { presets: [saberPreset] }
```

---

## File Structure

```
saber-design/
├── tokens/
│   ├── colors.json       — Color primitives and semantic tokens
│   ├── typography.json   — Font families, sizes, weights, scales
│   ├── spacing.json      — 4px grid, layout dimensions, component sizes
│   ├── radius.json       — Border radius scale
│   └── shadows.json      — Elevation shadows, focus rings
├── css/
│   ├── variables.css     — All tokens as :root CSS custom properties
│   ├── utilities.css     — Component classes (btn, card, input, etc.)
│   └── tailwind-preset.js— Tailwind v4 preset
├── README.md             — This file
├── DESIGN.md             — Full design specification and rules
└── preview.html          — Visual token browser (open in browser)
```

---

## Core Tokens at a Glance

| Token | Value | Use |
|-------|-------|-----|
| `--accent` | `#097fe8` | Interactive, links, CTAs |
| `--text-primary` | `#000` / `#f6f5f4` | Body text |
| `--text-secondary` | `#31302e` / `#b9b5b0` | Labels, metadata |
| `--text-tertiary` | `#a39e98` / `#5a5650` | Disabled, captions |
| `--bg-primary` | `#fff` / `#0d0c0b` | Page background |
| `--bg-secondary` | `#f6f5f4` / `#1a1917` | Cards, sidebar |
| `--font-display` | Archivo Black | Headlines |
| `--font-sans` | Inter | Everything else |
| `--font-mono` | JetBrains Mono | Code |
| `--space-6` | `24px` | Grid gutter, card padding |
| `--radius-md` | `8px` | Default component radius |

---

## Preview

Open `preview.html` in any browser — no server required.

---

## Design Rules

See `DESIGN.md` for the full spec: grid, color usage, typography hierarchy, component patterns, do's and don'ts, animation.
