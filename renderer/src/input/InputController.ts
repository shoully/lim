import type Phaser from "phaser";
import type { GameState, PlayerIntent } from "engine";

export class InputController {
  constructor(
    private scene: Phaser.Scene,
    private getState: () => GameState,
    private dispatch: (cmd: PlayerIntent) => void
  ) {
    scene.input.on("pointerdown", () => {
      const state = this.getState();
      const pid = state.turn.currentPlayerId;
      if (state.turn.phase === "DRAW") {
        this.dispatch({ type: "INTENT_DRAW", playerId: pid });
      }
    });

    scene.input.on(
      "gameobjectdown",
      (_pointer: Phaser.Input.Pointer, obj: Phaser.GameObjects.GameObject) => {
        const anyObj = obj as any;
        const cardId: string | undefined = anyObj.cardId;
        if (!cardId) return;

        const state = this.getState();
        const pid = state.turn.currentPlayerId;

        if (state.turn.phase === "MAIN") {
          this.dispatch({ type: "INTENT_PLAY_CARD", playerId: pid, cardId });
        }
      }
    );

    scene.input.keyboard?.on("keydown-E", () => {
      const state = this.getState();
      const pid = state.turn.currentPlayerId;
      if (state.turn.phase === "END") {
        this.dispatch({ type: "INTENT_END_TURN", playerId: pid });
      }
    });
  }
}