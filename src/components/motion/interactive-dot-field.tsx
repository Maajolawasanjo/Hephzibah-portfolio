"use client";

import { useEffect, useRef } from "react";

type Dot = {
  originX: number;
  originY: number;
  x: number;
  y: number;
};

const DOT_RADIUS = 0.75;
const DOT_STEP = 15.5;
const CURSOR_RADIUS = 500;
const BULGE_STRENGTH = 67;
const TWO_PI = Math.PI * 2;

/**
 * A lightweight adaptation of the cursor-reactive dot field on the reference
 * portfolio. The canvas sits behind the hero content and never captures input.
 */
export function InteractiveDotField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d", { alpha: true });
    if (!canvas || !context) return;

    const ctx = context;
    const element: HTMLCanvasElement = canvas;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const dots: Dot[] = [];

    let width = 0;
    let height = 0;
    let fill: CanvasGradient | null = null;
    let animationFrame: number | null = null;
    let canAnimate = !reducedMotion.matches && finePointer.matches;
    let pointerX = -10000;
    let pointerY = -10000;
    let previousX: number | null = null;
    let previousY: number | null = null;
    let lastMoveAt = 0;
    let pointerSpeed = 0;
    let engagement = 0;

    function draw() {
      if (!fill || width === 0 || height === 0) return;
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = fill;
      ctx.beginPath();

      for (const dot of dots) {
        ctx.moveTo(dot.x + DOT_RADIUS, dot.y);
        ctx.arc(dot.x, dot.y, DOT_RADIUS, 0, TWO_PI);
      }

      ctx.fill();
    }

    function resetDots() {
      for (const dot of dots) {
        dot.x = dot.originX;
        dot.y = dot.originY;
      }
      engagement = 0;
      draw();
    }

    function resize() {
      const rect = element.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;

      width = rect.width;
      height = rect.height;

      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      element.width = Math.round(width * pixelRatio);
      element.height = Math.round(height * pixelRatio);
      ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

      const columns = Math.floor(width / DOT_STEP);
      const rows = Math.floor(height / DOT_STEP);
      const paddingX = (width - columns * DOT_STEP) / 2;
      const paddingY = (height - rows * DOT_STEP) / 2;

      dots.length = 0;
      for (let row = 0; row < rows; row++) {
        for (let column = 0; column < columns; column++) {
          const x = paddingX + (column + 0.5) * DOT_STEP;
          const y = paddingY + (row + 0.5) * DOT_STEP;
          dots.push({ originX: x, originY: y, x, y });
        }
      }

      fill = ctx.createLinearGradient(0, 0, width, height);
      fill.addColorStop(0, "rgba(178, 144, 219, 0.50)");
      fill.addColorStop(1, "rgba(224, 190, 245, 0.62)");
      draw();
    }

    function animate() {
      animationFrame = null;
      if (!canAnimate || document.hidden) return;

      const target = performance.now() - lastMoveAt < 85 ? pointerSpeed : 0;
      engagement += (target - engagement) * 0.1;
      if (engagement < 0.003) engagement = 0;

      let moving = false;
      const radiusSquared = CURSOR_RADIUS * CURSOR_RADIUS;

      for (const dot of dots) {
        let targetX = dot.originX;
        let targetY = dot.originY;
        const dx = pointerX - dot.originX;
        const dy = pointerY - dot.originY;
        const distanceSquared = dx * dx + dy * dy;

        if (engagement > 0.003 && distanceSquared < radiusSquared) {
          const distance = Math.sqrt(distanceSquared);
          const influence = 1 - distance / CURSOR_RADIUS;
          const push = influence * influence * BULGE_STRENGTH * engagement;
          const angle = Math.atan2(dy, dx);
          targetX -= Math.cos(angle) * push;
          targetY -= Math.sin(angle) * push;
        }

        const shiftX = (targetX - dot.x) * 0.15;
        const shiftY = (targetY - dot.y) * 0.15;
        dot.x += shiftX;
        dot.y += shiftY;

        if (Math.abs(shiftX) > 0.01 || Math.abs(shiftY) > 0.01) {
          moving = true;
        }
      }

      draw();
      if (engagement > 0 || moving) {
        animationFrame = window.requestAnimationFrame(animate);
      }
    }

    function requestFrame() {
      if (animationFrame === null && canAnimate && !document.hidden) {
        animationFrame = window.requestAnimationFrame(animate);
      }
    }

    function onPointerMove(event: PointerEvent) {
      if (!canAnimate || event.pointerType === "touch") return;
      const rect = element.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const closeToCanvas =
        x >= -CURSOR_RADIUS &&
        x <= width + CURSOR_RADIUS &&
        y >= -CURSOR_RADIUS &&
        y <= height + CURSOR_RADIUS;

      if (!closeToCanvas) {
        pointerSpeed = 0;
        return;
      }

      pointerSpeed =
        previousX === null || previousY === null
          ? 0
          : Math.min(Math.hypot(x - previousX, y - previousY) / 5, 1);
      previousX = x;
      previousY = y;
      pointerX = x;
      pointerY = y;
      lastMoveAt = performance.now();
      requestFrame();
    }

    function onMotionPreferenceChange() {
      canAnimate = !reducedMotion.matches && finePointer.matches;
      if (!canAnimate) {
        if (animationFrame !== null) window.cancelAnimationFrame(animationFrame);
        animationFrame = null;
        resetDots();
      }
    }

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(element);
    resize();
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    reducedMotion.addEventListener("change", onMotionPreferenceChange);
    finePointer.addEventListener("change", onMotionPreferenceChange);

    return () => {
      if (animationFrame !== null) window.cancelAnimationFrame(animationFrame);
      resizeObserver.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      reducedMotion.removeEventListener("change", onMotionPreferenceChange);
      finePointer.removeEventListener("change", onMotionPreferenceChange);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}
