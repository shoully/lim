import Phaser from "phaser";
import type { GameState, PlayerIntent } from "engine";
import { StateBinder } from "../../mapping/StateBinder";
import { InputController } from "../../input/InputController";

export class GameScene extends Phaser.Scene {
  private binder!: StateBinder;
  private inputController!: InputController;

  private getState!: () => GameState;
  private dispatch!: (cmd: PlayerIntent) => void;

  constructor() {
    super("GameScene");
  }

  init(data: { getState: () => GameState; dispatch: (cmd: PlayerIntent) => void }) {
    this.getState = data.getState;
    this.dispatch = data.dispatch;
  }

  create() {
    const w = this.scale.width;
    const h = this.scale.height;

    // Subtle table felt lines & zone labels
    const g = this.add.graphics();
    g.lineStyle(1, 0xffffff, 0.14);
    g.lineBetween(30, h / 2 + 5, w - 30, h / 2 + 5);

    const labelStyle: Phaser.Types.GameObjects.Text.TextStyle = {
      fontFamily: "system-ui, -apple-system, sans-serif",
      fontSize: "11px",
      color: "#a7f3d0",
      fontStyle: "bold"
    };

    this.add.text(105, 42, "P2 DECK", labelStyle).setOrigin(0.5).setAlpha(0.7);
    this.add.text(w / 2 + 45, 42, "PLAYER 2 HAND", labelStyle).setOrigin(0.5).setAlpha(0.7);
    this.add.text(w / 2 + 45, 182, "PLAYER 2 TABLE", labelStyle).setOrigin(0.5).setAlpha(0.55);

    this.add.text(w / 2 + 45, 316, "PLAYER 1 TABLE", labelStyle).setOrigin(0.5).setAlpha(0.55);
    this.add.text(105, h - 42, "P1 DECK", labelStyle).setOrigin(0.5).setAlpha(0.7);
    this.add.text(w / 2 + 45, h - 42, "PLAYER 1 HAND (click a card in MAIN phase)", labelStyle).setOrigin(0.5).setAlpha(0.7);

    this.binder = new StateBinder(this);
    this.inputController = new InputController(this, () => this.getState(), (cmd) => this.dispatch(cmd));
    this.binder.bind(this.getState());
  }

  update() {
    this.binder.bind(this.getState());
  }
}
