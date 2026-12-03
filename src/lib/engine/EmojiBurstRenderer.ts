import { CanvasRenderer } from "./CanvasRenderer";

class EmojiParticle {
  private age = 0;

  constructor(
    public x: number,
    public y: number,
    private vx: number,
    private vy: number,
    private readonly emoji: string,
    private readonly size: number,
    private readonly life: number,
    private rotation = 0,
    private readonly spin = (Math.random() - 0.5) * 8,
  ) {}

  get alive(): boolean {
    return this.age < this.life;
  }

  update(dt: number, gravity: number): void {
    this.age += dt;
    this.vy += gravity * dt;
    this.vx *= 0.99;
    this.x += this.vx * dt;
    this.y += this.vy * dt;
    this.rotation += this.spin * dt;
  }

  draw(ctx: CanvasRenderingContext2D): void {
    const t = this.age / this.life;
    const scale = t < 0.15 ? t / 0.15 : 1; // pop in
    ctx.save();
    ctx.globalAlpha = t > 0.7 ? 1 - (t - 0.7) / 0.3 : 1; // fade out
    ctx.translate(this.x, this.y);
    ctx.rotate(this.rotation);
    ctx.font = `${this.size * scale}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`;
    ctx.fillText(this.emoji, 0, 0);
    ctx.restore();
  }
}

/** Physics-driven emoji confetti. Sleeps (no rAF) whenever it has nothing to draw. */
export class EmojiBurstRenderer extends CanvasRenderer {
  private particles: EmojiParticle[] = [];
  private static readonly GRAVITY = 1400;
  private static readonly MAX = 260;

  burst(x: number, y: number, emojis: string[], count = 18): void {
    for (let i = 0; i < count; i++) {
      const angle = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.1;
      const speed = 420 + Math.random() * 520;
      this.add(
        new EmojiParticle(
          x,
          y,
          Math.cos(angle) * speed,
          Math.sin(angle) * speed,
          this.pick(emojis),
          20 + Math.random() * 22,
          1.1 + Math.random() * 0.8,
        ),
      );
    }
    this.start();
  }

  rain(emojis: string[], count = 70): void {
    for (let i = 0; i < count; i++) {
      this.add(
        new EmojiParticle(
          Math.random() * this.width,
          -40 - Math.random() * this.height * 0.8,
          (Math.random() - 0.5) * 80,
          100 + Math.random() * 200,
          this.pick(emojis),
          24 + Math.random() * 26,
          2.4 + Math.random() * 1.2,
        ),
      );
    }
    this.start();
  }

  protected draw(dt: number): void {
    this.ctx.textAlign = "center";
    this.ctx.textBaseline = "middle";
    for (const p of this.particles) {
      p.update(dt, EmojiBurstRenderer.GRAVITY * 0.5);
      p.draw(this.ctx);
    }
    this.particles = this.particles.filter((p) => p.alive && p.y < this.height + 80);
    if (this.particles.length === 0) this.stop();
  }

  private add(p: EmojiParticle): void {
    if (this.particles.length >= EmojiBurstRenderer.MAX) this.particles.shift();
    this.particles.push(p);
  }

  private pick(list: string[]): string {
    return list[Math.floor(Math.random() * list.length)];
  }
}
