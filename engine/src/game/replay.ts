import type { GameState } from "./gameTypes";
import type { SystemCommand } from "../commands/command";
import { applySystem } from "../commands/builtins";

export function replayFromSystemCommands(initial: GameState, commands: SystemCommand[]): GameState {
  return commands.reduce((s, cmd) => {
    const next = applySystem(s, cmd);
    next.actionLog = [...next.actionLog, { idx: next.nextActionIdx, command: cmd }];
    next.nextActionIdx += 1;
    return next;
  }, initial);
}