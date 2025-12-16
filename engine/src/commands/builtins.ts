import type { GameState } from "../game/gameTypes";
import type { SystemCommand } from "./command";

function clone<T>(obj: T): T {
  return structuredClone(obj);
}

export function applySystem(state: GameState, cmd: SystemCommand): GameState {
  const s = clone(state);

  switch (cmd.type) {
    case "SYS_DRAW_CARD": {
      const from = s.zones[cmd.fromZoneId];
      const to = s.zones[cmd.toZoneId];
      if (!from || !to) throw new Error("Zone not found");

      const top = from.cards[from.cards.length - 1];
      if (!top) return s;

      from.cards.pop();
      to.cards.push(top);
      return s;
    }

    case "SYS_PLAY_CARD": {
      const from = s.zones[cmd.fromZoneId];
      const to = s.zones[cmd.toZoneId];
      if (!from || !to) throw new Error("Zone not found");

      const idx = from.cards.indexOf(cmd.cardId);
      if (idx === -1) throw new Error("Card not in fromZone");

      from.cards.splice(idx, 1);
      to.cards.push(cmd.cardId);
      return s;
    }

    case "SYS_SET_PHASE":
      s.turn.phase = cmd.phase;
      return s;

    case "SYS_END_TURN": {
      const playerIds = Object.keys(s.players);
      const currentIdx = playerIds.indexOf(s.turn.currentPlayerId);
      const nextIdx = (currentIdx + 1) % playerIds.length;

      s.turn.currentPlayerId = playerIds[nextIdx]!;
      s.turn.turnNumber += 1;
      s.turn.phase = "DRAW";
      return s;
    }
  }
}