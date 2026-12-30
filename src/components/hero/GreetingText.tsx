
import { useEffect, useState } from "react";

const GREETINGS = [
  "hello",
  "สวัสดีค่ะ",
  "こんにちは",
];

const TYPE_SPEED = 120;
const DELETE_SPEED = 65;
const HOLD_DURATION = 2200;
const NEXT_WORD_DELAY = 350;

// Keep Thai combining marks together when typing.
const segmenter = new Intl.Segmenter(undefined, {
  granularity: "grapheme",
});

const words = GREETINGS.map((word) =>
  Array.from(segmenter.segment(word), (item) => item.segment)
);

export default function GreetingText() {
  const [wordIndex, setWordIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(
    words[0].length
  );
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) return;

    const currentWord = words[wordIndex];

    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting && charIndex === currentWord.length) {
      // Pause when the entire greeting is visible.
      timeout = setTimeout(() => {
        setIsDeleting(true);
      }, HOLD_DURATION);

    } else if (isDeleting && charIndex === 0) {
      // Move to the next language.
      timeout = setTimeout(() => {
        setWordIndex(
          (previous) => (previous + 1) % words.length
        );
        setIsDeleting(false);
      }, NEXT_WORD_DELAY);

    } else {
      // Type or delete one character.
      timeout = setTimeout(() => {
        setCharIndex(
          (previous) => previous + (isDeleting ? -1 : 1)
        );
      }, isDeleting ? DELETE_SPEED : TYPE_SPEED);
    }

    return () => clearTimeout(timeout);
  }, [wordIndex, charIndex, isDeleting]);

  const greeting = words[wordIndex]
    .slice(0, charIndex)
    .join("");

  return (
    <p className="hero-greeting" aria-label="Hello, I'm">
      <span aria-hidden="true">
        <span className="greeting-word">
          {greeting}
          <span className="greeting-cursor" />
        </span>
        <span className="greeting-suffix">, i'm</span>
      </span>
    </p>
  );
}
