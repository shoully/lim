<div align="center">

# lim — Deterministic Card Game Engine

**A clean, modular TypeScript card game engine separated from its Phaser 3 renderer and Capacitor mobile app.**

[![Try Live Demo](https://img.shields.io/badge/▶_Try_Live_Demo-Phaser_3_Web-6366F1?style=for-the-badge)](https://shoully.github.io/lim/)
[![Buy Me a Coffee](https://img.shields.io/badge/Buy_Me_a_Coffee-FFDD00?style=for-the-badge&logo=buy-me-a-coffee&logoColor=black)](https://buymeacoffee.com/ihabahmed)

</div>

---

### Architecture
Game rules stay 100% deterministic and decoupled from the screen, making replays, testing, and multiplayer sync straightforward:

```mermaid
flowchart LR
    App["app/ (Vite + Capacitor)"] --> Renderer["renderer/ (Phaser 3)"]
    Renderer -- "PlayerIntent" --> Engine["engine/ (Pure TS Rules & Replay)"]
    Engine -- "Immutable GameState & Snapshots" --> Renderer
```

- **`engine/`** — Pure deterministic TypeScript logic (seeded RNG, cards, zones, players, `SystemCommand[]` replay, and state snapshots). Zero DOM or Phaser imports.
- **`renderer/`** — **Phaser 3** visual layer (`GameScene`, `CardView`, `ZoneLayout`, `Animations`). Only submits `PlayerIntent` actions — never contains game rules.
- **`app/`** — **Vite** web build + **Capacitor** wrapper for iOS and Android.

### Quick Start
Requires **Node.js 18+** and **pnpm 9+**:

```bash
pnpm install
pnpm -r build   # Build all packages
pnpm -r test    # Run deterministic engine & replay tests (Vitest)
pnpm dev        # Start the Phaser 3 web demo locally
```

### Mobile (Capacitor)
```bash
pnpm --filter app build
pnpm --filter app cap sync
pnpm --filter app cap open ios      # or android
```

### Support
If this starter engine saved you time, feel free to support my work: ☕ **[buymeacoffee.com/ihabahmed](https://buymeacoffee.com/ihabahmed)**

---

<sub>Created by **Ihab Ahmed** · Licensed under [MIT](LICENSE)</sub>
