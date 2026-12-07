import type { Rules, PlayerIntent, SystemCommand } from "../../commands/command";
import type { GameState } from "../../game/gameTypes";
import { PHASE_DRAW, PHASE_END, PHASE_MAIN } from "./types";

function must<T>(value: T | undefined, msg: string): T {
  if (value === undefined) throw new Error(msg);
  return value;
}

function computeScores(state: GameState): GameState {
  const players = { ...state.players };
  for (const p of Object.values(players)) {
    const table = must(state.zones[p.zones.table], `Missing zone: ${p.zones.table}`);
    players[p.id] = { ...p, score: table.cards.length };
  }
  return { ...state, players };
}

function computeGameOver(state: GameState): GameState {
  const anyCardsLeft = Object.values(state.players).some((p) => {
    const deck = must(state.zones[p.zones.deck], `Missing zone: ${p.zones.deck}`).cards.length;
    const hand = must(state.zones[p.zones.hand], `Missing zone: ${p.zones.hand}`).cards.length;
    return deck + hand > 0;
  });

  if (!anyCardsLeft) {
    const players = Object.values(state.players)
      .slice()
      .sort((a, b) => b.score - a.score);
    const winner = players[0]!;
    return { ...state, gameOver: { winnerPlayerId: winner.id, reason: "No cards left" } };
  }

  return state;
}

export const drawPlayRules: Rules = {
  resolveIntent(state: GameState, intent: PlayerIntent): { cmds: SystemCommand[] } | { error: string } {
    const pid = state.turn.currentPlayerId;
    const me = state.players[pid];
    if (!me) return { error: "No current player" };

    if (intent.playerId !== pid) return { error: "Not your turn" };

    if (intent.type === "INTENT_DRAW") {
      if (state.turn.phase !== PHASE_DRAW) return { error: "Not in DRAW phase" };
      const deck = state.zones[me.zones.deck];
      if (!deck) return { error: "Missing deck zone" };
      if (!deck.cards.length) return { error: "Deck empty" };

      return {
        cmds: [
          { type: "SYS_DRAW_CARD", playerId: pid, fromZoneId: me.zones.deck, toZoneId: me.zones.hand },
          { type: "SYS_SET_PHASE", phase: PHASE_MAIN }
        ]
      };
    }

    if (intent.type === "INTENT_PLAY_CARD") {
      if (state.turn.phase !== PHASE_MAIN) return { error: "Not in MAIN phase" };
      const hand = state.zones[me.zones.hand];
      if (!hand) return { error: "Missing hand zone" };
      if (!hand.cards.includes(intent.cardId)) return { error: "Card not in hand" };

      return {
        cmds: [
          {
            type: "SYS_PLAY_CARD",
            playerId: pid,
            cardId: intent.cardId,
            fromZoneId: me.zones.hand,
            toZoneId: me.zones.table
          },
          { type: "SYS_SET_PHASE", phase: PHASE_END }
        ]
      };
    }

    if (intent.type === "INTENT_END_TURN") {
      if (state.turn.phase !== PHASE_END) return { error: "Not in END phase" };
      return { cmds: [{ type: "SYS_END_TURN" }] };
    }

    return { error: "Unknown intent" };
  },

  derive(state: GameState): GameState {
    let next = computeScores(state);

    if (next.turn.phase === PHASE_MAIN) {
      const pid = next.turn.currentPlayerId;
      const me = next.players[pid];
      if (me) {
        const hand = next.zones[me.zones.hand];
        if (hand && hand.cards.length === 0) {
          next = { ...next, turn: { ...next.turn, phase: PHASE_END } };
        }
      }
    }

    return computeGameOver(next);
  }
};