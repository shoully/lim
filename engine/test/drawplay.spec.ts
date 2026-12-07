import { describe, it, expect } from "vitest";
import { GameEngine } from "../src/game/gameEngine";
import { createDrawPlayGame } from "../src/examples/drawplay/setup";
import { drawPlayRules } from "../src/examples/drawplay/rules";
import type { PlayerIntent, SystemCommand } from "../src/commands/command";
import { replayFromSystemCommands } from "../src/game/replay";

describe("drawplay hardening: intents vs system commands", () => {
  it("renderer cannot express illegal phase advance (type-level)", () => {
    const _ok: PlayerIntent = { type: "INTENT_DRAW", playerId: "P1" };

    // @ts-expect-error SYS_SET_PHASE is not a PlayerIntent
    const _illegal: PlayerIntent = { type: "SYS_SET_PHASE", phase: "MAIN" };

    expect(_ok.type).toBe("INTENT_DRAW");
    expect((_illegal as any).type).toBe("SYS_SET_PHASE");
  });

  it("replay(initial, systemCommands) is identical to live execution", () => {
    const s0 = createDrawPlayGame(42);
    const engine = new GameEngine(drawPlayRules);

    let s = s0;

    for (let i = 0; i < 4; i++) {
      const pid = s.turn.currentPlayerId;
      const me = s.players[pid];
      if (!me) throw new Error("Missing current player");

      s = engine.step(s, { type: "INTENT_DRAW", playerId: pid });

      if (s.turn.phase === "MAIN") {
        const hand = s.zones[me.zones.hand];
        if (!hand) throw new Error("Missing hand zone");

        if (hand.cards.length) {
          const cardId = hand.cards[hand.cards.length - 1]!;
          s = engine.step(s, { type: "INTENT_PLAY_CARD", playerId: pid, cardId });
        }
      }

      if (s.turn.phase === "END") {
        s = engine.step(s, { type: "INTENT_END_TURN", playerId: pid });
      }
    }

    const systemCommands = s.actionLog.map((x) => x.command as SystemCommand);
    const s2 = replayFromSystemCommands(createDrawPlayGame(42), systemCommands, drawPlayRules);

    expect(s2).toEqual(s);
  });
});