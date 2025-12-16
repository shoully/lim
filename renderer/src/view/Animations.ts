import Phaser from "phaser";

export function tweenMove(
  scene: Phaser.Scene,
  obj: Phaser.GameObjects.GameObject,
  x: number,
  y: number,
  durationMs: number
) {
  scene.tweens.add({ targets: obj, x, y, duration: durationMs, ease: "Sine.easeInOut" });
}