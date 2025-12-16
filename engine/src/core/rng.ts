export interface IRng {
  next(): number;
  nextInt(maxExclusive: number): number;
  getState(): RngState;
}

export type RngState = {
  algo: "mulberry32";
  seed: number;
  a: number;
};

export class Mulberry32 implements IRng {
  private a: number;
  private seed: number;

  constructor(seed: number, a?: number) {
    this.seed = seed | 0;
    this.a = (a ?? seed) | 0;
  }

  next(): number {
    let t = (this.a += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }

  nextInt(maxExclusive: number): number {
    if (maxExclusive <= 0) throw new Error("maxExclusive must be > 0");
    return Math.floor(this.next() * maxExclusive);
  }

  getState(): RngState {
    return { algo: "mulberry32", seed: this.seed, a: this.a };
  }

  static fromState(state: RngState): Mulberry32 {
    if (state.algo !== "mulberry32") throw new Error("Unknown RNG algo");
    return new Mulberry32(state.seed, state.a);
  }
}