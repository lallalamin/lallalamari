
import { useEffect, useRef } from "react";

import "./PaintCanvas.css";

interface Pixel {
  x: number;
  y: number;
  hue: number;
  createdAt: number;
}

interface Point {
  x: number;
  y: number;
}

const PIXEL_SIZE = 4;
const BRUSH_SIZE = 3;
const STROKE_LIFETIME = 2400;
const BRUSH_OPACITY = 0.75;
const COLOR_SPEED = 0.6;

export default function PaintCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext("2d");
    if (!context) return;

    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const pixels = new Map<string, Pixel>();

    let previousPoint: Point | null = null;
    let distance = 0;
    let animationFrame = 0;

    let width = 0;
    let height = 0;

    function resizeCanvas() {
      if (!canvas || !context) return;

      const rect = canvas.getBoundingClientRect();

      const dpr = Math.min(
        window.devicePixelRatio || 1,
        2
      );

      width = rect.width;
      height = rect.height;

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);

      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      context.imageSmoothingEnabled = false;

      pixels.clear();
      previousPoint = null;
    }

    function paintPixel(
      x: number,
      y: number,
      hue: number,
      now: number
    ) {
      const gridX = Math.floor(x / PIXEL_SIZE);
      const gridY = Math.floor(y / PIXEL_SIZE);

      const radius = Math.floor(BRUSH_SIZE / 2);

      for (let dx = -radius; dx <= radius; dx++) {
        for (let dy = -radius; dy <= radius; dy++) {
          const px = gridX + dx;
          const py = gridY + dy;

          const key = `${px},${py}`;

          pixels.set(key, {
            x: px * PIXEL_SIZE,
            y: py * PIXEL_SIZE,
            hue,
            createdAt: now,
          });
        }
      }
    }

    function render(now: number) {
      if (!context) return;

      context.clearRect(0, 0, width, height);

      pixels.forEach((pixel, key) => {
        const age = now - pixel.createdAt;

        if (age >= STROKE_LIFETIME) {
          pixels.delete(key);
          return;
        }

        const opacity = 1 - age / STROKE_LIFETIME;

        context.globalAlpha =
          opacity * BRUSH_OPACITY;

        context.fillStyle =
          `hsl(${pixel.hue}, 65%, 78%)`;

        context.fillRect(
          pixel.x,
          pixel.y,
          PIXEL_SIZE,
          PIXEL_SIZE
        );
      });

      context.globalAlpha = 1;

      animationFrame = pixels.size
        ? requestAnimationFrame(render)
        : 0;
    }

    function handlePointerMove(event: PointerEvent) {
      if (!canvas || motionPreference.matches) return;
      if (!event.isPrimary) return;

      const rect = canvas.getBoundingClientRect();

      const point: Point = {
        x: event.clientX - rect.left,
        y: event.clientY - rect.top,
      };

      const now = performance.now();

      if (previousPoint) {
        const dx = point.x - previousPoint.x;
        const dy = point.y - previousPoint.y;

        const movement = Math.hypot(dx, dy);

        const steps = Math.max(
          1,
          Math.ceil(movement / (PIXEL_SIZE / 2))
        );

        for (let i = 0; i <= steps; i++) {
          const progress = i / steps;

          const x = previousPoint.x + dx * progress;
          const y = previousPoint.y + dy * progress;

          const hue =
            ((distance + movement * progress) *
              COLOR_SPEED) % 360;

          paintPixel(x, y, hue, now);
        }

        distance += movement;
      } else {
        paintPixel(
          point.x,
          point.y,
          (distance * COLOR_SPEED) % 360,
          now
        );
      }

      previousPoint = point;

      if (!animationFrame) {
        animationFrame = requestAnimationFrame(render);
      }
    }

    function resetPointer() {
      previousPoint = null;
    }

    function handleMotionChange() {
      if (motionPreference.matches) {
        pixels.clear();
        previousPoint = null;

        cancelAnimationFrame(animationFrame);
        animationFrame = 0;

        context?.clearRect(0, 0, width, height);
      }
    }

    const resizeObserver = new ResizeObserver(
      resizeCanvas
    );

    resizeObserver.observe(canvas);
    resizeCanvas();

    canvas.addEventListener(
      "pointermove",
      handlePointerMove
    );

    canvas.addEventListener(
      "pointerdown",
      resetPointer
    );

    canvas.addEventListener(
      "pointerleave",
      resetPointer
    );

    canvas.addEventListener(
      "pointerup",
      resetPointer
    );

    canvas.addEventListener(
      "pointercancel",
      resetPointer
    );

    motionPreference.addEventListener(
      "change",
      handleMotionChange
    );

    return () => {
      resizeObserver.disconnect();

      cancelAnimationFrame(animationFrame);

      canvas.removeEventListener(
        "pointermove",
        handlePointerMove
      );

      canvas.removeEventListener(
        "pointerdown",
        resetPointer
      );

      canvas.removeEventListener(
        "pointerleave",
        resetPointer
      );

      canvas.removeEventListener(
        "pointerup",
        resetPointer
      );

      canvas.removeEventListener(
        "pointercancel",
        resetPointer
      );

      motionPreference.removeEventListener(
        "change",
        handleMotionChange
      );
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="contact-paint-canvas"
      aria-hidden="true"
    />
  );
}
