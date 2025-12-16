import Phaser from "phaser";
import type { GameState, PlayerIntent } from "engine";
import { PHASE_DRAW, PHASE_MAIN } from "engine";

export class InputController {
  constructor(
    private scene: Phaser.Scene,
    private getState: () => GameState,
    private dispatch: (cmd: PlayerIntent) => void
  ) {
    scene.input.on("pointerdown", () => {
      const state = this.getState();
      const pid = state.turn.currentPlayerId;
      if (state.turn.phase === PHASE_DRAW) {
        this.dispatch({ type: "INTENT_DRAW", playerId: pid });
      }
    });

    scene.input.on("gameobjectdown", (_p, obj) => {
      const anyObj = obj as any;
      const cardId: string | undefined = anyObj.cardId;
      if (!cardId) return;

      const state = this.getState();
      const pid = state.turn.currentPlayerId;

      if (state.turn.phase === PHASE_MAIN) {
        this.dispatch({ type: "INTENT_PLAY_CARD", playerId: pid, cardId });
      }
    });

    scene.input.keyboard?.on("keydown-E", () => {
      const state = this.getState();
      const pid = state.turn.currentPlayerId;
      if (state.turn.phase === "END") {
        this.dispatch({ type: "INTENT_END_TURN", playerId: pid });
      }
    });
  }
}