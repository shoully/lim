import Phaser from "phaser";

export class CardView extends Phaser.GameObjects.Container {
  public readonly cardId: string;

  constructor(scene: Phaser.Scene, cardId: string, title: string) {
    super(scene, 0, 0);
    this.cardId = cardId;

    const rect = scene.add.rectangle(0, 0, 90, 130, 0xffffff).setStrokeStyle(2, 0x222222);
    const label = scene.add.text(-40, -10, title, { color: "#000", fontSize: "12px", wordWrap: { width: 80 } });

    this.add([rect, label]);
    this.setSize(90, 130);
    this.setInteractive(new Phaser.Geom.Rectangle(-45, -65, 90, 130), Phaser.Geom.Rectangle.Contains);

    scene.add.existing(this);
  }
}