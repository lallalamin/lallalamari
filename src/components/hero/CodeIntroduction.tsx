
import { useEffect, useState } from "react";

const tokens = [
  { text: "❯ ", type: "prompt" },
  { text: "const ", type: "keyword" },
  { text: "mari = {\n", type: "default" },
  { text: "  engineer: ", type: "default" },
  { text: "true", type: "boolean" },
  { text: ",\n", type: "default" },
  { text: "  maker: ", type: "default" },
  { text: "true", type: "boolean" },
  { text: ",\n", type: "default" },
  { text: "  curious: ", type: "default" },
  { text: '"always"', type: "string" },
  { text: "\n};", type: "default" },
];

const totalLength = tokens.reduce(
  (total, token) => total + token.text.length,
  0
);

export default function CodeIntroduction() {
  const [visibleCount, setVisibleCount] = useState(0);

  useEffect(() => {
    if (
      window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
    ) {
      setVisibleCount(totalLength);
      return;
    }

    let count = 0;

    const timer = window.setInterval(() => {
      count++;
      setVisibleCount(count);

      if (count >= totalLength) {
        window.clearInterval(timer);
      }
    }, 45);

    return () => window.clearInterval(timer);
  }, []);

  let remaining = visibleCount;

  return (
    <pre className="code-introduction">
      <code>
        {tokens.map((token, index) => {
          const visibleText = token.text.slice(
            0,
            Math.max(0, remaining)
          );

          remaining -= token.text.length;

          return (
            <span
              key={index}
              className={`code-${token.type}`}
            >
              {visibleText}
            </span>
          );
        })}

        <span className="typing-cursor" />
      </code>
    </pre>
  );
}
