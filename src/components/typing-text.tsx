"use client";

import { useEffect, useState } from "react";

type TypingTextProps = {
  words: string[];
};

export function TypingText({ words }: TypingTextProps) {
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIndex] ?? "";
    const typingSpeed = deleting ? 60 : 100;
    const delay = deleting
      ? typingSpeed
      : text.length === current.length
        ? 2000
        : typingSpeed;

    const timer = setTimeout(() => {
      if (!deleting && text.length < current.length) {
        setText(current.slice(0, text.length + 1));
        return;
      }
      if (!deleting && text.length === current.length) {
        setDeleting(true);
        return;
      }
      if (deleting && text.length > 0) {
        setText(current.slice(0, text.length - 1));
        return;
      }
      setDeleting(false);
      setWordIndex((i) => (i + 1) % words.length);
    }, delay);

    return () => clearTimeout(timer);
  }, [text, deleting, wordIndex, words]);

  return (
    <span className="font-semibold text-indigo-500">
      {text}
      <span className="ml-0.5 inline-block w-0.5 animate-pulse bg-indigo-500 align-middle">
        &nbsp;
      </span>
    </span>
  );
}
