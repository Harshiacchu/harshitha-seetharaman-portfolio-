export type Pose = { x: number; y: number; rotate: number; scale: number };

export type CardPath = {
  /** Off-screen start, as if thrown in from the edge. */
  from: Pose;
  /** Where it lands on the pile. */
  land: Pose;
  /** Where the swoosh sends it. */
  exit: Pose;
  throwDelay: number;
  exitDelay: number;
};

export type ChoreoOptions = {
  count: number;
  width: number;
  height: number;
  seed?: number;
  /** The last N cards are "featured": they land in a clean fan, centre-front. */
  featured?: number;
};

/** Fan slots for featured cards, back to front (fractions of width; degrees). */
const FAN = [
  { x: -0.2, y: -0.05, rotate: -8 },
  { x: 0.2, y: -0.03, rotate: 7 },
  { x: 0, y: 0.04, rotate: -2 },
];

/**
 * Plans the intro: cards are thrown onto a pile, then swept off the screen
 * together. Uses a seeded PRNG, so every visit gets the same "hand-placed"
 * pile instead of random noise. All times are in seconds, distances in px
 * from the viewport centre.
 */
export class ThrowChoreographer {
  static readonly STAGGER = 0.11;
  static readonly FLIGHT = 0.75;
  static readonly HOLD = 0.6;
  static readonly SWOOSH = 0.6;
  static readonly SWOOSH_STAGGER = 0.025;

  private readonly rand: () => number;

  constructor(private readonly opts: ChoreoOptions) {
    this.rand = ThrowChoreographer.mulberry32(opts.seed ?? 11);
  }

  plan(): CardPath[] {
    const { count, width, height, featured = 0 } = this.opts;
    const fanCount = Math.min(featured, FAN.length);
    const fanStart = count - fanCount;
    const fanX = width < 640 ? 0.35 : 1;
    const reach = Math.hypot(width, height) * 0.75;
    const spreadX = width * (width < 640 ? 0.16 : 0.26);
    const spreadY = height * 0.18;

    return Array.from({ length: count }, (_, i) => {
      // Throw from evenly spaced directions around the screen, with jitter.
      const angle = (i / count) * Math.PI * 2 + this.between(-0.35, 0.35);
      const from: Pose = {
        x: Math.cos(angle) * reach,
        y: Math.sin(angle) * reach,
        rotate: this.between(-60, 60),
        scale: 1.25,
      };
      const scatter: Pose = {
        x: this.between(-spreadX, spreadX),
        y: this.between(-spreadY, spreadY),
        rotate: this.between(-13, 13),
        scale: 1,
      };
      // Fill the fan from the back, so the top card always gets the centre slot.
      const slot = i >= fanStart ? FAN[FAN.length - fanCount + (i - fanStart)] : undefined;
      const land: Pose = slot
        ? {
            x: slot.x * width * fanX,
            y: slot.y * height,
            rotate: slot.rotate,
            scale: i === count - 1 ? 1.12 : 1.04,
          }
        : scatter;
      // Everything leaves the same way: one swoosh to the upper left.
      const exit: Pose = {
        x: land.x - width * 1.4,
        y: land.y - height * this.between(0.15, 0.45),
        rotate: land.rotate - this.between(18, 32),
        scale: 0.9,
      };
      return {
        from,
        land,
        exit,
        throwDelay: i * ThrowChoreographer.STAGGER,
        // The last card thrown sits on top, so it leaves first.
        exitDelay: (count - 1 - i) * ThrowChoreographer.SWOOSH_STAGGER,
      };
    });
  }

  /** When card i touches down (~70% into its flight, where the ease overshoots). */
  impactAt(i: number): number {
    return i * ThrowChoreographer.STAGGER + ThrowChoreographer.FLIGHT * 0.7;
  }

  /** Index of the first featured card. */
  get featuredFrom(): number {
    return this.opts.count - Math.min(this.opts.featured ?? 0, FAN.length);
  }

  /** When the last card has landed. */
  get landedAt(): number {
    return (this.opts.count - 1) * ThrowChoreographer.STAGGER + ThrowChoreographer.FLIGHT;
  }

  /** When the swoosh begins. */
  get swooshAt(): number {
    return this.landedAt + ThrowChoreographer.HOLD;
  }

  /** When the last card has left the screen. */
  get doneAt(): number {
    return (
      this.swooshAt +
      (this.opts.count - 1) * ThrowChoreographer.SWOOSH_STAGGER +
      ThrowChoreographer.SWOOSH
    );
  }

  private between(min: number, max: number): number {
    return min + this.rand() * (max - min);
  }

  private static mulberry32(seed: number): () => number {
    let a = seed >>> 0;
    return () => {
      a = (a + 0x6d2b79f5) >>> 0;
      let t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
}
