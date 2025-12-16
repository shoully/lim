import Phaser from "phaser";
import { GameEngine, createDrawPlayGame, drawPlayRules } from "engine";
import { GameScene } from "renderer";
import { wireCapacitorLifecycle } from "./platform/capacitorLifecycle";

export function startGameApp(mount: HTMLElement) {
  let state = createDrawPlayGame(12345);
  const engine = new GameEngine(drawPlayRules);

  const getState = () => state;
  const dispatch = (intent: any) => {
    state = engine.step(state, intent);
  };

  wireCapacitorLifecycle(
    () => {
      // placeholder: persist state/actionLog outside engine if desired
    },
    () => {
      // placeholder: restore if needed
    }
  );

  const config: Phaser.Types.Core.GameConfig = {
    type: Phaser.AUTO,
    parent: mount,
    width: 900,
    height: 600,
    backgroundColor: "#0b3d2e",
    scene: [GameScene]
  };

  const game = new Phaser.Game(config);
  game.scene.start("GameScene", { getState, dispatch });

  return { game, getState, dispatch };
}