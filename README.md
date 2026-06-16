# Enforced Spatial Constraints

> A Vercel-style wireframe prototyping engine focused on spatial rehearsal and enforced layout proportions.

Built with **Svelte 5**, **XState**, **UnoCSS**, and **Bun**.

---

## ⚡ 1-Minute Quick Start

```bash
bun install && bun run dev
```

Open [http://localhost:5173](http://localhost:5173).

- **Click the canvas** to drop a block at that grid position.
- **Click a block** to select it — the right panel shows its controls.
- **Drag a block** to move it; other blocks react in real time.
- **Sidebar** → pick a Composition (Hero, Cards, etc.) to inject a preset pattern.
- **CLEAR BUFFER** resets the canvas.

---

## 🕐 10-Minute Feature Tour

### The Canvas
The canvas is a grid-aligned workspace measured in **atomic units** (9 px × scale). Every block snaps to this grid on release. Scroll the scale slider in the header to zoom the entire grid from 1× to 8×.

### Blocks
Every element on the canvas is an **Atomic Block** — a parametric rectangle described by four grid values (`x`, `y`, `w`, `h`) and a `weight`. Click anywhere on the empty canvas to place a block there. The block's size label (`w×h`) and weight badge appear in the bottom-right corner.

### Spatial Weight & Constraint Engine
The engine runs an iterative **Relaxation Algorithm** (SDF-inspired) that prevents overlaps:

- **AUTO mode** (default): after every placement or resize, blocks push each other away in proportion to their `weight`. A block with weight 5 exerts much more pressure than one with weight 1.
- **BYPASS mode**: disables automatic relaxation — blocks can freely overlap for manual arrangement.
- **RELAX button**: triggers a single manual relaxation pass at any time.

Change a selected block's weight via the **Weight** slider in the Inspector. Try placing a Hero section, increasing its weight to 8, then dragging it — watch lighter blocks scatter.

### Compositions
Pre-built layout patterns you can inject in one click:

| Composition | Description |
|---|---|
| Navigation Header | Full-width nav bar with logo and action area |
| Hero Section | Large hero block with headline, subtext, and CTA |
| Three Card Layout | Three equal-width content cards |
| Dashboard Layout | Sidebar + main content area |

All blocks in a composition are placed at the canvas origin and immediately relaxed.

### Inspector Panel
Select any block to open its Inspector:
- **Width / Height** sliders resize in grid units.
- **Spatial Weight** slider (1–10) controls relaxation pressure.
- **DELETE BLOCK** removes the block and deselects.

---

## 🏗 Architecture & Longer Reference

### Tech Stack

| Layer | Library | Why |
|---|---|---|
| Framework | Svelte 5 (Runes mode) | Fine-grained reactivity, zero runtime overhead |
| State Machine | XState v5 | Explicit states (`idle` / `dragging`) prevent impossible transitions |
| Styling | UnoCSS | Atomic CSS with no purge step |
| Toolchain | Bun | Sub-second installs and dev server |

### Project Layout

```
apps/web/
  src/
    lib/
      editor.machine.ts   — XState actor: blocks, drag, relax, composition events
      constraints.ts      — Iterative SDF relaxation + grid-snap
      compositions.ts     — Parametric block presets
      components/
        Canvas.svelte     — Grid canvas, click-to-add, drag dispatch
        Block.svelte      — Single block: renders, drag start, selection
        Sidebar.svelte    — Composition palette + clear action
        Inspector.svelte  — Per-block weight/size controls
        AtomicButton.svelte — Unit-scaled button primitive
    routes/
      +layout.svelte      — UnoCSS, CSS design tokens
      +page.svelte        — Three-column shell: Sidebar / Canvas / Inspector
```

### Coordinate System

All block positions are stored in **grid units** (integers). One grid unit = `UNIT_SIZE × scalar` pixels (9 × scale). The XState machine operates entirely in grid units; the Canvas component converts between pixel mouse events and grid units before dispatching.

### State Machine States

```
idle ──────── START_DRAG ──→ dragging
  ↑                               │
  └─────── STOP_DRAG ─────────────┘
```

In `dragging`, `UPDATE_BLOCK` applies the relaxation algorithm but skips grid-snap (smoothness during drag). On `STOP_DRAG`, all blocks snap to the nearest integer grid position.

### Extending Compositions

Add entries to `src/lib/compositions.ts`:

```ts
MY_LAYOUT: {
  name: 'My Layout',
  blocks: [
    { x: 0, y: 0, w: 48, h: 6, weight: 3 },
    { x: 0, y: 8, w: 24, h: 20, weight: 1 },
  ]
}
```

The sidebar picks them up automatically.

### Scripts

```bash
bun run dev      # Start development server
bun run build    # Production build
bun run check    # Svelte type-check
bun run lint     # ESLint + Prettier
```

---

*Part of the "Spatial Rehearsal" series.*
