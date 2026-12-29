
import { useEffect, useRef } from "react";

interface SpotlightTextProps {
  text: string;
}

export default function SpotlightText({
  text,
}: SpotlightTextProps) {
  const containerRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = containerRef.current;
    if (!element) return;

    let animationId = 0;
    let hovering = false;

    let x = 50;
    let y = 50;
    let targetX = 50;
    let targetY = 50;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    function handlePointerMove(event: PointerEvent) {
      if (!element) return;

      const rect = element.getBoundingClientRect();

      hovering = true;

      targetX =
        ((event.clientX - rect.left) / rect.width) * 100;

      targetY =
        ((event.clientY - rect.top) / rect.height) * 100;
    }

    function handlePointerLeave() {
      hovering = false;
    }

    function animate(time: number) {
      if (!element) return;

      // Automatically float when not hovering
      if (!hovering) {
        targetX = reducedMotion
          ? 50
          : 50 + Math.sin(time * 0.0008) * 32;

        targetY = reducedMotion
          ? 50
          : 50 + Math.cos(time * 0.001) * 15;
      }

      x += (targetX - x) * 0.08;
      y += (targetY - y) * 0.08;

      element.style.setProperty("--spot-x", `${x}%`);
      element.style.setProperty("--spot-y", `${y}%`);

      animationId = requestAnimationFrame(animate);
    }

    element.addEventListener(
      "pointermove",
      handlePointerMove
    );

    element.addEventListener(
      "pointerleave",
      handlePointerLeave
    );

    animationId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationId);

      element.removeEventListener(
        "pointermove",
        handlePointerMove
      );

      element.removeEventListener(
        "pointerleave",
        handlePointerLeave
      );
    };
  }, []);

  return (
    <span className="spotlight-text" ref={containerRef}>
      <span className="spotlight-outline">{text}</span>

      <span
        className="spotlight-glow"
        aria-hidden="true"
      />

      <span
        className="spotlight-filled"
        aria-hidden="true"
      >
        {text}
      </span>

      <span
        className="spotlight-ring"
        aria-hidden="true"
      />
    </span>
  );
}
