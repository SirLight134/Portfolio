import { useEffect, useState } from "react";

export default function AnimatedText({ children, className = "" }) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const letters = String(children).split("");

  return (
    <span className={className}>
      {letters.map((char, i) => (
        <span
          key={i}
          className={`inline-block ${
            isVisible ? "animate-fall-in" : "opacity-0"
          }`}
          style={{
            animationDelay: `${i * 0.05}s`, // Stagger delay
            animationFillMode: "backwards",
          }}
        >
          {char === " " ? "\u00A0" : char}
        </span>
      ))}
    </span>
  );
}
