
import { useEffect, useRef } from "react";
import portrait from "../../assets/avatar/ascii-portrait-layers.json";

const COLOR = "#84283F";
const SCATTER_COLOR = "#9B79BD";

const CELL_WIDTH = 6;
const CELL_HEIGHT = 10;

// Eye tracking
const MAX_MOVEMENT = 12;
const EYE_SMOOTHING = 0.12;

// Particle scattering
const SCATTER_RADIUS = 125;
const SCATTER_STRENGTH = 95;
const PARTICLE_SMOOTHING = 0.09;

// Gradient
const GLOW_RADIUS = 160;
const GLOW_OPACITY = 0.85;

interface Point {
  x: number;
  y: number;
}

interface Particle {
  char: string;
  x: number;
  y: number;
  offsetX: number;
  offsetY: number;
}

function createParticles(layer: string[]): Particle[] {
  const particles: Particle[] = [];

  layer.forEach((row, rowIndex) => {
    [...row].forEach((char, colIndex) => {
      if (char === " ") return;

      particles.push({
        char,
        x: (colIndex + 0.5) * CELL_WIDTH,
        y: (rowIndex + 0.5) * CELL_HEIGHT,
        offsetX: 0,
        offsetY: 0,
      });
    });
  });

  return particles;
}

function getCenter(particles: Particle[]): Point {
  const total = particles.reduce(
    (acc, particle) => ({
      x: acc.x + particle.x,
      y: acc.y + particle.y,
    }),
    { x: 0, y: 0 }
  );

  const count = Math.max(particles.length, 1);

  return {
    x: total.x / count,
    y: total.y / count,
  };
}

function lerp(
  current: number,
  target: number,
  amount: number
) {
  return current + (target - current) * amount;
}

export default function AsciiPortrait() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const width = portrait.columns * CELL_WIDTH;
    const height = portrait.rows * CELL_HEIGHT;
    const dpr = window.devicePixelRatio || 1;

    canvas.width = width * dpr;
    canvas.height = height * dpr;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let mouse: Point | null = null;
    let isHovering = false;
    let animationId = 0;

    let glowX = width / 2;
    let glowY = height / 2;
    let glowOpacity = 0;

    // Convert the static ASCII grid into particles.
    const particles = createParticles(portrait.base);

    // Keep pupils independent of the base portrait.
    const eyes = [
      {
        particles: createParticles(portrait.leftPupil),
        offsetX: 0,
        offsetY: 0,
      },
      {
        particles: createParticles(portrait.rightPupil),
        offsetX: 0,
        offsetY: 0,
      },
    ].map((eye) => ({
      ...eye,
      center: getCenter(eye.particles),
    }));

    function handlePointerMove(event: PointerEvent) {
        const rect = canvas!.getBoundingClientRect();

        if (!rect.width || !rect.height) return;

        const localX = event.clientX - rect.left;
        const localY = event.clientY - rect.top;

        const inside =
            localX >= 0 &&
            localX <= rect.width &&
            localY >= 0 &&
            localY <= rect.height;

        mouse = {
            x: localX * (width / rect.width),
            y: localY * (height / rect.height),
        };

        if (inside && !isHovering) {
            glowX = mouse.x;
            glowY = mouse.y;
        }

        isHovering = inside;
    }

    function resetMouse() {
      mouse = null;
      isHovering = false;
    }

    // Draw the pastel gradient behind the characters.
    function drawGlow() {
        const glow = glowRef.current;
        if (!glow) return;

        if (mouse && isHovering) {
            glowX = lerp(glowX, mouse.x, 0.12);
            glowY = lerp(glowY, mouse.y, 0.12);
        }

        glowOpacity = lerp(
            glowOpacity,
            isHovering ? GLOW_OPACITY : 0,
            0.08
        );

        glow.style.left = `${(glowX / width) * 100}%`;
        glow.style.top = `${(glowY / height) * 100}%`;
        glow.style.opacity = `${glowOpacity}`;
        }

    // Calculate how far each character is pushed.
    function updateParticle(particle: Particle) {
      let targetX = 0;
      let targetY = 0;

      if (mouse && isHovering && !reducedMotion) {
        const dx = particle.x - mouse.x;
        const dy = particle.y - mouse.y;

        const distance = Math.hypot(dx, dy);

        if (distance < SCATTER_RADIUS) {
          const influence =
            1 - distance / SCATTER_RADIUS;

          const force =
            Math.pow(influence, 1.5) *
            SCATTER_STRENGTH;

          const angle =
            distance === 0
              ? 0
              : Math.atan2(dy, dx);

          targetX = Math.cos(angle) * force;
          targetY = Math.sin(angle) * force;
        }
      }

      particle.offsetX = lerp(
        particle.offsetX,
        targetX,
        PARTICLE_SMOOTHING
      );

      particle.offsetY = lerp(
        particle.offsetY,
        targetY,
        PARTICLE_SMOOTHING
      );
    }

    function drawParticles() {
      if (!ctx) return;

      particles.forEach((particle) => {
        updateParticle(particle);

        const displacement = Math.hypot(
          particle.offsetX,
          particle.offsetY
        );

        ctx.fillStyle =
          displacement > 20
            ? SCATTER_COLOR
            : COLOR;

        ctx.fillText(
          particle.char,
          particle.x + particle.offsetX,
          particle.y + particle.offsetY
        );
      });
    }

    // Preserve the existing eye-tracking animation.
    function drawEyes() {
      if (!ctx) return;

      ctx.fillStyle = COLOR;

      eyes.forEach((eye) => {
        let targetX = 0;
        let targetY = 0;

        if (mouse && !reducedMotion) {
          const dx = mouse.x - eye.center.x;
          const dy = mouse.y - eye.center.y;

          const angle = Math.atan2(dy, dx);

          const distance = Math.min(
            Math.hypot(dx, dy) * 0.1,
            MAX_MOVEMENT
          );

          targetX = Math.cos(angle) * distance;
          targetY = Math.sin(angle) * distance;
        }

        eye.offsetX = lerp(
          eye.offsetX,
          targetX,
          EYE_SMOOTHING
        );

        eye.offsetY = lerp(
          eye.offsetY,
          targetY,
          EYE_SMOOTHING
        );

        eye.particles.forEach((particle) => {
          ctx.fillText(
            particle.char,
            particle.x + eye.offsetX,
            particle.y + eye.offsetY
          );
        });
      });
    }

    function animate() {
      if (!ctx) return;

      ctx.clearRect(0, 0, width, height);

      ctx.font = "10px monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      // Rendering order matters.
      drawGlow();
      drawParticles();
      drawEyes();

      animationId = requestAnimationFrame(animate);
    }

    window.addEventListener(
      "pointermove",
      handlePointerMove
    );

    document.documentElement.addEventListener(
      "pointerleave",
      resetMouse
    );

    window.addEventListener("blur", resetMouse);
    window.addEventListener("pointercancel", resetMouse);

    function handlePointerUp(event: PointerEvent) {
      if (event.pointerType !== "mouse") {
        resetMouse();
      }
    }

    window.addEventListener("pointerup", handlePointerUp);

    animate();

    return () => {
      cancelAnimationFrame(animationId);

      window.removeEventListener(
        "pointermove",
        handlePointerMove
      );

      document.documentElement.removeEventListener(
        "pointerleave",
        resetMouse
      );

      window.removeEventListener("blur", resetMouse);
      window.removeEventListener("pointercancel", resetMouse);
      window.removeEventListener("pointerup", handlePointerUp);
    };
  }, []);

  return (
    <div className="ascii-portrait">
        <div className="ascii-stage">
        <div
            ref={glowRef}
            className="ascii-glow"
            aria-hidden="true"
        />

        <canvas
            ref={canvasRef}
            role="img"
            aria-label="Interactive ASCII illustration of Mari"
        />
        </div>

        <span className="ascii-caption">
        &gt;_ move your cursor around me!
        </span>
    </div>
    );
}
