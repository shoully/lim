import type { CardDef, CardInstance } from "../model/card";
import type { Player, PlayerId } from "../model/player";
import type { Zone, ZoneId } from "../model/zone";
import type { RngState } from "../core/rng";

export type Phase = string;

export interface TurnState {
  currentPlayerId: PlayerId;
  turnNumber: number;
  phase: Phase;
}

export interface GameState {
  version: 1;
  rng: RngState;

  cardDefs: Record<string, CardDef>;
  cards: Record<string, CardInstance>;

  players: Record<PlayerId, Player>;
  zones: Record<ZoneId, Zone>;

  turn: TurnState;

  actionLog: Array<{ idx: number; command: unknown }>;
  nextActionIdx: number;

  gameOver?: { winnerPlayerId?: PlayerId; reason: string };
}