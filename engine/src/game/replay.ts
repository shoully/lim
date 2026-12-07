import type { GameState } from "./gameTypes";
import type { Rules, SystemCommand } from "../commands/command";
import { applySystem } from "../commands/builtins";
import { snapshotJson } from "../core/snapshot";

/**
 * Deterministically rebuild state from an initial state + system commands.
 * To match live execution, we also run rules.derive (if provided) after each command.
 */
export function replayFromSystemCommands(
  initial: GameState,
  commands: SystemCommand[],
  rules?: Pick<Rules, "derive">
): GameState {
  return commands.reduce((s, cmd) => {
    let next = applySystem(s, cmd);

    const snap = snapshotJson(cmd);
    next.actionLog = [...next.actionLog, { idx: next.nextActionIdx, command: snap }];
    next.nextActionIdx += 1;

    if (rules?.derive) next = rules.derive(next);

    return next;
  }, initial);
}