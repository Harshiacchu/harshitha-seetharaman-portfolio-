/** Tracks the pointer relative to an element, with eased (lerped) smoothing. */
export class PointerTracker {
  x = -9999;
  y = -9999;
  active = false;

  private targetX = -9999;
  private targetY = -9999;

  constructor(
    private readonly target: HTMLElement,
    private readonly smoothing = 0.12,
  ) {
    window.addEventListener("pointermove", this.onMove, { passive: true });
    document.addEventListener("pointerleave", this.onLeave);
  }

  update(): void {
    this.x += (this.targetX - this.x) * this.smoothing;
    this.y += (this.targetY - this.y) * this.smoothing;
  }

  destroy(): void {
    window.removeEventListener("pointermove", this.onMove);
    document.removeEventListener("pointerleave", this.onLeave);
  }

  private readonly onMove = (e: PointerEvent): void => {
    const rect = this.target.getBoundingClientRect();
    this.targetX = e.clientX - rect.left;
    this.targetY = e.clientY - rect.top;
    if (!this.active) {
      this.x = this.targetX;
      this.y = this.targetY;
    }
    this.active = true;
  };

  private readonly onLeave = (): void => {
    this.active = false;
    this.targetX = this.targetY = -9999;
  };
}
