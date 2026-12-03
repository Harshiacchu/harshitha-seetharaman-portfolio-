import { CanvasRenderer } from "./CanvasRenderer";
import { PointerTracker } from "./PointerTracker";

export type SignalFieldOptions = {
  spacing: number;
  amplitude: number;
  radius: number;
  baseColor: string;
  hotColor: string;
};

type Node = { x: number; y: number; seed: number };

/**
 * A dotted "data terrain" that undulates like a carrier wave and lights up
 * around the pointer. Each dot is a sample point on a 2D interference field.
 */
export class SignalFieldRenderer extends CanvasRenderer {
  private nodes: Node[] = [];
  private readonly pointer: PointerTracker;
  private readonly options: SignalFieldOptions;

  constructor(canvas: HTMLCanvasElement, options: Partial<SignalFieldOptions> = {}) {
    super(canvas);
    this.options = {
      spacing: 26,
      amplitude: 10,
      radius: 180,
      baseColor: "#edebe6",
      hotColor: "#c6ff3d",
      ...options,
    };
    this.pointer = new PointerTracker(canvas);
  }

  override destroy(): void {
    super.destroy();
    this.pointer.destroy();
  }

  protected override onResize(): void {
    const { spacing } = this.options;
    this.nodes = [];
    for (let y = spacing / 2; y < this.height + spacing; y += spacing) {
      for (let x = spacing / 2; x < this.width + spacing; x += spacing) {
        this.nodes.push({ x, y, seed: Math.random() });
      }
    }
  }

  protected draw(_dt: number, t: number): void {
    const { amplitude, radius, baseColor, hotColor } = this.options;
    const { ctx, pointer } = this;
    pointer.update();

    for (const n of this.nodes) {
      const wave =
        Math.sin(n.x * 0.008 + t * 0.9) * Math.cos(n.y * 0.011 - t * 0.6) +
        Math.sin((n.x + n.y) * 0.004 + t * 0.4) * 0.5;
      const dy = wave * amplitude;

      const dx = n.x - pointer.x;
      const dyP = n.y + dy - pointer.y;
      const dist = Math.hypot(dx, dyP);
      const heat = Math.max(0, 1 - dist / radius);

      // Push dots away from the pointer slightly for a lens effect
      const push = heat * 14;
      const px = n.x + (dist > 0 ? (dx / dist) * push : 0);
      const py = n.y + dy + (dist > 0 ? (dyP / dist) * push : 0);

      const size = 0.8 + (wave + 1.5) * 0.35 + heat * 2.2;
      const alpha = 0.08 + (wave + 1.5) * 0.06 + heat * 0.8;

      ctx.globalAlpha = Math.min(alpha, 1);
      ctx.fillStyle = heat > 0.15 ? hotColor : baseColor;
      ctx.fillRect(px - size / 2, py - size / 2, size, size);
    }
    ctx.globalAlpha = 1;
  }
}
