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
    this.binder = new StateBinder(this);
    this.inputController = new InputController(this, () => this.getState(), (cmd) => this.dispatch(cmd));
    this.binder.bind(this.getState());
  }

  update() {
    this.binder.bind(this.getState());
  }
}