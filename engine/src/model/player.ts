export type PlayerId = string;

export interface Player {
  id: PlayerId;
  name: string;
  zones: {
    hand: string;
    deck: string;
    discard: string;
    table: string;
  };
  score: number;
}