const GLYPHS = "!<>-_\\/[]{}=+*^?#01ΣΔ░▒";

type QueueItem = { from: string; to: string; start: number; end: number; char?: string };

/**
 * Decodes text from random glyphs into its final value, character by character.
 * Framework-agnostic: emits each frame through `onUpdate`.
 */
export class TextScrambler {
  private queue: QueueItem[] = [];
  private frame = 0;
  private frameId = 0;
  private resolve: (() => void) | null = null;

  constructor(
    private readonly onUpdate: (value: string) => void,
    private readonly glyphs = GLYPHS,
  ) {}

  scramble(from: string, to: string, frames = 28): Promise<void> {
    this.cancel();
    const length = Math.max(from.length, to.length);
    this.queue = Array.from({ length }, (_, i) => {
      const start = Math.floor(Math.random() * (frames * 0.5));
      return {
        from: from[i] ?? "",
        to: to[i] ?? "",
        start,
        end: start + Math.floor(Math.random() * frames * 0.5) + 4,
      };
    });
    this.frame = 0;
    return new Promise((res) => {
      this.resolve = res;
      this.step();
    });
  }

  cancel(): void {
    cancelAnimationFrame(this.frameId);
    this.resolve?.();
    this.resolve = null;
  }

  private readonly step = (): void => {
    let output = "";
    let done = 0;
    for (const item of this.queue) {
      if (this.frame >= item.end) {
        done++;
        output += item.to;
      } else if (this.frame >= item.start) {
        if (!item.char || Math.random() < 0.3) item.char = this.randomGlyph();
        output += item.to === " " ? " " : item.char;
      } else {
        output += item.from;
      }
    }
    this.onUpdate(output);
    if (done === this.queue.length) {
      this.resolve?.();
      this.resolve = null;
      return;
    }
    this.frame++;
    this.frameId = requestAnimationFrame(this.step);
  };

  private randomGlyph(): string {
    return this.glyphs[Math.floor(Math.random() * this.glyphs.length)];
  }
}
