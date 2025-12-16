export type CardId = string;

export interface CardDef {
  id: string;
  name: string;
  tags?: string[];
  meta?: Record<string, unknown>;
}

export interface CardInstance {
  instanceId: CardId;
  defId: string;
  faceUp: boolean;
}