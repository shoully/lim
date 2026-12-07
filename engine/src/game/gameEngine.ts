import type { GameState } from "./gameTypes";
import type { PlayerIntent, Rules, SystemCommand } from "../commands/command";
import { applySystem } from "../commands/builtins";
import { snapshotJson } from "../core/snapshot";

export class GameEngine {
  constructor(private rules: Rules) {}

  step(state: GameState, intent: PlayerIntent): GameState {
    if (state.gameOver) return state;

    const resolved = this.rules.resolveIntent(state, intent);
    if ("error" in resolved) return state;

    let next = state;

    for (const cmd of resolved.cmds) {
      next = applySystem(next, cmd);

      const snap = snapshotJson(cmd);
      next.actionLog = [...next.actionLog, { idx: next.nextActionIdx, command: snap }];
      next.nextActionIdx += 1;
    }

    if (this.rules.derive) next = this.rules.derive(next);
    return next;
  }

  replay(initial: GameState, commands: SystemCommand[]): GameState {
    return commands.reduce((s, cmd) => {
      const next = applySystem(s, cmd);

      const snap = snapshotJson(cmd);
      next.actionLog = [...next.actionLog, { idx: next.nextActionIdx, command: snap }];
      next.nextActionIdx += 1;

      return next;
    }, initial);
  }
}