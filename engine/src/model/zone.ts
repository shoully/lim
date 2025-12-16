import type { CardId } from "./card";

export type ZoneId = string;

export interface Zone {
  id: ZoneId;
  name: string;
  ownerPlayerId?: string;
  ordered: boolean;
  cards: CardId[];
}