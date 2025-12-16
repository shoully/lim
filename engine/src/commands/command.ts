import type { GameState } from "../game/gameTypes";

export type PlayerIntent =
  | { type: "INTENT_DRAW"; playerId: string }
  | { type: "INTENT_PLAY_CARD"; playerId: string; cardId: string }
  | { type: "INTENT_END_TURN"; playerId: string };

export type SystemCommand =
  | { type: "SYS_DRAW_CARD"; playerId: string; fromZoneId: string; toZoneId: string }
  | { type: "SYS_PLAY_CARD"; playerId: string; cardId: string; fromZoneId: string; toZoneId: string }
  | { type: "SYS_SET_PHASE"; phase: string }
  | { type: "SYS_END_TURN" };

export type AnyCommand = PlayerIntent | SystemCommand;

export interface Rules {
  resolveIntent(state: GameState, intent: PlayerIntent): { cmds: SystemCommand[] } | { error: string };
  derive?(state: GameState): GameState;
}