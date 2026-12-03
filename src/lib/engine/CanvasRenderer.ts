/**
 * Base class for every animated canvas on the site.
 * Owns the render loop, DPR-aware sizing and lifecycle so subclasses
 * only implement what they draw (Template Method pattern).
 */
export abstract class CanvasRenderer {
  protected readonly ctx: CanvasRenderingContext2D;
  protected width = 0;
  protected height = 0;

  private frameId = 0;
  private running = false;
  private lastTime = 0;
  private readonly resizeObserver: ResizeObserver;

  constructor(protected readonly canvas: HTMLCanvasElement) {
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("CanvasRenderer: 2D context unavailable");
    this.ctx = ctx;
    this.resizeObserver = new ResizeObserver(() => this.resize());
  }

  /** Begin observing size. Call once after construction (subclass fields are ready by then). */
  mount(): this {
    this.resizeObserver.observe(this.canvas);
    this.resize();
    return this;
  }

  start(): void {
    if (this.running) return;
    this.running = true;
    this.lastTime = performance.now();
    this.frameId = requestAnimationFrame(this.tick);
  }

  stop(): void {
    this.running = false;
    cancelAnimationFrame(this.frameId);
  }

  /** Render a single static frame (used when motion is disabled). */
  renderStill(): void {
    this.ctx.clearRect(0, 0, this.width, this.height);
    this.draw(0, 0);
  }

  destroy(): void {
    this.stop();
    this.resizeObserver.disconnect();
  }

  protected onResize(): void {}

  protected abstract draw(dt: number, time: number): void;

  private resize(): void {
    const rect = this.canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.width = rect.width;
    this.height = rect.height;
    this.canvas.width = Math.round(rect.width * dpr);
    this.canvas.height = Math.round(rect.height * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.onResize();
    if (!this.running) this.renderStill();
  }

  private readonly tick = (now: number): void => {
    if (!this.running) return;
    const dt = Math.min((now - this.lastTime) / 1000, 0.05);
    this.lastTime = now;
    this.ctx.clearRect(0, 0, this.width, this.height);
    this.draw(dt, now / 1000);
    // draw() may call stop() (e.g. when a particle system empties)
    if (this.running) this.frameId = requestAnimationFrame(this.tick);
  };
}
