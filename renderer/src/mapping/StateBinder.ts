import Phaser from "phaser";
import type { GameState } from "engine";
import { CardView } from "../view/CardView";
import { layoutZone } from "../view/ZoneLayout";
import { tweenMove } from "../view/Animations";

function must<T>(value: T | undefined, msg: string): T {
  if (value === undefined) throw new Error(msg);
  return value;
}

export class StateBinder {
  private cardViews = new Map<string, CardView>();
  private lastZoneOfCard = new Map<string, string>();

  constructor(private scene: Phaser.Scene) {}

  bind(state: GameState) {
    for (const [cardId, card] of Object.entries(state.cards)) {
      if (!this.cardViews.has(cardId)) {
        const def = must(state.cardDefs[card.defId], `Missing card def: ${card.defId}`);
        const view = new CardView(this.scene, cardId, def.name);
        this.cardViews.set(cardId, view);
      }
    }

    for (const zone of Object.values(state.zones)) {
      const points = layoutZone(this.scene.scale.width, this.scene.scale.height, zone.id, zone.cards.length);

      zone.cards.forEach((cardId, idx) => {
        const view = this.cardViews.get(cardId)!;
        const p = points[idx]!;
        const prevZone = this.lastZoneOfCard.get(cardId);

        if (!prevZone) view.setPosition(p.x, p.y);
        else if (prevZone !== zone.id) tweenMove(this.scene, view, p.x, p.y, 180);
        else view.setPosition(p.x, p.y);

        view.setDepth(1000 + idx);
        this.lastZoneOfCard.set(cardId, zone.id);
      });
    }
  }
}