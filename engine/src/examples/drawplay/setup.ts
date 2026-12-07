import type { GameState } from "../../game/gameTypes";
import type { CardDef, CardInstance } from "../../model/card";
import { Mulberry32 } from "../../core/rng";
import { PHASE_DRAW } from "./types";

export function createDrawPlayGame(seed: number): GameState {
  const rng = new Mulberry32(seed);

  // IMPORTANT: must be per-game, not module-global, for deterministic replays.
  let nextInstance = 1;
  const cid = () => `card_${nextInstance++}`;

  const cardDefs: Record<string, CardDef> = {};
  for (let i = 1; i <= 10; i++) {
    cardDefs[`N_${i}`] = {
      id: `N_${i}`,
      name: `Number ${i}`,
      tags: ["number"],
      meta: { value: i }
    };
  }

  const makeDeckInstances = (count: number): Record<string, CardInstance> => {
    const defs = Object.keys(cardDefs);
    const out: Record<string, CardInstance> = {};
    for (let i = 0; i < count; i++) {
      const defId = defs[rng.nextInt(defs.length)]!;
      const instanceId = cid();
      out[instanceId] = { instanceId, defId, faceUp: false };
    }
    return out;
  };

  const p1Cards = makeDeckInstances(5);
  const p2Cards = makeDeckInstances(5);
  const cards: Record<string, CardInstance> = { ...p1Cards, ...p2Cards };

  const p1DeckId = "p1_deck", p1HandId = "p1_hand", p1DiscardId = "p1_discard", p1TableId = "p1_table";
  const p2DeckId = "p2_deck", p2HandId = "p2_hand", p2DiscardId = "p2_discard", p2TableId = "p2_table";

  const zones = {
    [p1DeckId]: { id: p1DeckId, name: "P1 Deck", ownerPlayerId: "P1", ordered: true, cards: Object.keys(p1Cards) },
    [p1HandId]: { id: p1HandId, name: "P1 Hand", ownerPlayerId: "P1", ordered: true, cards: [] },
    [p1DiscardId]: { id: p1DiscardId, name: "P1 Discard", ownerPlayerId: "P1", ordered: true, cards: [] },
    [p1TableId]: { id: p1TableId, name: "P1 Table", ownerPlayerId: "P1", ordered: false, cards: [] },

    [p2DeckId]: { id: p2DeckId, name: "P2 Deck", ownerPlayerId: "P2", ordered: true, cards: Object.keys(p2Cards) },
    [p2HandId]: { id: p2HandId, name: "P2 Hand", ownerPlayerId: "P2", ordered: true, cards: [] },
    [p2DiscardId]: { id: p2DiscardId, name: "P2 Discard", ownerPlayerId: "P2", ordered: true, cards: [] },
    [p2TableId]: { id: p2TableId, name: "P2 Table", ownerPlayerId: "P2", ordered: false, cards: [] }
  } as const;

  const shuffle = (zoneId: string) => {
    const z = (zones as any)[zoneId] as { cards: string[] };
    for (let i = z.cards.length - 1; i > 0; i--) {
      const j = rng.nextInt(i + 1);
      const a = z.cards[i]!;
      const b = z.cards[j]!;
      z.cards[i] = b;
      z.cards[j] = a;
    }
  };
  shuffle(p1DeckId);
  shuffle(p2DeckId);

  return {
    version: 1,
    rng: rng.getState(),
    cardDefs,
    cards,
    players: {
      P1: { id: "P1", name: "Player 1", zones: { hand: p1HandId, deck: p1DeckId, discard: p1DiscardId, table: p1TableId }, score: 0 },
      P2: { id: "P2", name: "Player 2", zones: { hand: p2HandId, deck: p2DeckId, discard: p2DiscardId, table: p2TableId }, score: 0 }
    },
    zones: zones as any,
    turn: { currentPlayerId: "P1", turnNumber: 1, phase: PHASE_DRAW },
    actionLog: [],
    nextActionIdx: 0
  };
}