# Deterministic Card Engine (TS) + Phaser Renderer + Capacitor App (Monorepo)

## Structure
- `engine/` pure deterministic logic (no DOM/Phaser/platform APIs)
- `renderer/` Phaser 3 rendering layer (no rules)
- `app/` Web entry (Vite) + Capacitor integration

## Prerequisites
- Node.js 18+ (recommended 20+)
- pnpm 9+

## Install
```bash
pnpm install
```

## Build (all packages)
```bash
pnpm -r build
```

## Test (engine)
```bash
pnpm -r test
```

## Run web app
```bash
pnpm --filter app dev
```

## Mobile (Capacitor)
```bash
pnpm --filter app build
pnpm --filter app cap sync

pnpm --filter app cap open ios
pnpm --filter app cap open android
```

## Notes
- Renderer submits only `PlayerIntent` commands.
- Engine replays only `SystemCommand[]`.