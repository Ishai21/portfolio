"use client";

import { useEffect, useState } from "react";

export function RotatingWord({
  words,
  interval = 2400,
}: {
  words: string[];
  interval?: number;
}) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((v) => (v + 1) % words.length);
    }, interval);
    return () => clearInterval(id);
  }, [words.length, interval]);

  return (
    <span
      key={index}
      className="word-rotate inline-block italic text-accent"
      aria-live="polite"
    >
      {words[index]}
    </span>
  );
}
