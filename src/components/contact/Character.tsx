
import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";

import normal from "../../assets/contact/normal.png";
import closing from "../../assets/contact/closing.png";
import excitedImage from "../../assets/contact/excited.png";

import "./Character.css";

interface CharacterProps {
  excited: boolean;
}

interface Heart {
  id: number;
  x: number;
  drift: number;
  size: number;
  rotation: number;
  color: string;
  duration: number;
}

const HEART_COLORS = [
  "#F3B5CE",
  "#E8A4C0",
  "#C9B5E8",
  "#F5C6D8",
  "#DCC8EF",
  "#C4DFF6",
];

export default function Character({
  excited,
}: CharacterProps) {
  const [petting, setPetting] = useState(false);
  const [idleSmile, setIdleSmile] = useState(false);
  const [bouncing, setBouncing] = useState(false);
  const [hearts, setHearts] = useState<Heart[]>([]);

  const lastHeart = useRef(0);
  const heartId = useRef(0);

  const bounceTimer = useRef<number | undefined>(
    undefined
  );

  const idleTimer = useRef<number | undefined>(
    undefined
  );

  // Idle blinking and smiling
  useEffect(() => {
    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    function scheduleBlink() {
      idleTimer.current = window.setTimeout(() => {
        if (motionPreference.matches) {
          setIdleSmile(false);
          scheduleBlink();
          return;
        }

        setIdleSmile(true);

        idleTimer.current = window.setTimeout(() => {
          setIdleSmile(false);
          scheduleBlink();
        }, 700);
      }, 2500 + Math.random() * 2500);
    }

    scheduleBlink();

    return () => {
      window.clearTimeout(idleTimer.current);
    };
  }, []);

  // Generate floating hearts
  function createHearts(amount: number) {
    const newHearts: Heart[] = Array.from(
      { length: amount },
      () => ({
        id: heartId.current++,
        x: 10 + Math.random() * 80,
        drift: -70 + Math.random() * 140,
        size: 14 + Math.random() * 18,
        rotation: -25 + Math.random() * 50,
        duration: 1.8 + Math.random() * 1.2,
        color:
          HEART_COLORS[
            Math.floor(Math.random() * HEART_COLORS.length)
          ],
      })
    );

    setHearts((previous) =>
      [...previous, ...newHearts].slice(-70)
    );
  }

  // Petting interaction
  function handlePet() {
    setPetting(true);

    const now = performance.now();

    if (now - lastHeart.current > 100) {
      createHearts(1);
      lastHeart.current = now;
    }
  }

  // Clicking creates a bigger heart burst
  function handleClick() {
    createHearts(18);
    setBouncing(true);

    window.clearTimeout(bounceTimer.current);

    bounceTimer.current = window.setTimeout(() => {
      setBouncing(false);
    }, 650);
  }

  useEffect(() => {
    return () => {
      window.clearTimeout(bounceTimer.current);
    };
  }, []);

  // Expression priority:
  // Excited > Happy > Normal
  const expression = excited
    ? "excited"
    : petting || bouncing || idleSmile
      ? "happy"
      : "normal";

  return (
    <div className="contact-character">
      <button
        type="button"
        className={[
          "character-button",
          `expression-${expression}`,
          bouncing ? "is-bouncing" : "",
          excited ? "is-excited" : "",
        ].join(" ")}
        aria-label="Pet the character"
        onPointerEnter={handlePet}
        onPointerMove={handlePet}
        onPointerLeave={() => setPetting(false)}
        onPointerUp={() => setPetting(false)}
        onPointerCancel={() => setPetting(false)}
        onClick={handleClick}
      >
        <img
          src={normal}
          className="character-image character-normal"
          alt=""
          draggable={false}
        />

        <img
          src={closing}
          className="character-image character-happy"
          alt=""
          draggable={false}
        />

        <img
          src={excitedImage}
          className="character-image character-excited"
          alt=""
          draggable={false}
        />
      </button>

      <div
        className="character-hearts"
        aria-hidden="true"
      >
        {hearts.map((heart) => (
          <span
            key={heart.id}
            className="character-heart"
            style={
              {
                left: `${heart.x}%`,
                color: heart.color,
                fontSize: `${heart.size}px`,
                "--heart-drift": `${heart.drift}px`,
                "--heart-rotation": `${heart.rotation}deg`,
                "--heart-duration": `${heart.duration}s`,
              } as CSSProperties
            }
            onAnimationEnd={() =>
              setHearts((previous) =>
                previous.filter(
                  (item) => item.id !== heart.id
                )
              )
            }
          >
            <svg
                viewBox="0 0 32 32"
                width="1em"
                height="1em"
                aria-hidden="true"
            >
                <path
                d="M16 29
                    C13 27 2 19 2 10
                    C2 1 12 -1 16 7
                    C20 -1 30 1 30 10
                    C30 19 19 27 16 29
                    Z"
                fill="currentColor"
                />

                <ellipse
                cx="8.5"
                cy="8"
                rx="3"
                ry="1.8"
                fill="white"
                opacity="0.65"
                transform="rotate(-35 8.5 8)"
                />
            </svg>
          </span>
        ))}
      </div>
    </div>
  );
}
