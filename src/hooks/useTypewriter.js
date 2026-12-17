import { useEffect, useState } from 'react';

export function useTypewriter(words = [], options = {}) {
  const { typeSpeed = 75, deleteSpeed = 40, pauseMs = 1800 } = options;

  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState(words[0] || '');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (!words.length) return undefined;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setText(words[0]);
      return undefined;
    }

    const currentWord = words[wordIndex % words.length];
    let timeoutId;

    if (!isDeleting && text === currentWord) {
      timeoutId = window.setTimeout(() => setIsDeleting(true), pauseMs);
    } else if (isDeleting && text === '') {
      setIsDeleting(false);
      setWordIndex((prev) => (prev + 1) % words.length);
    } else {
      const nextLength = isDeleting ? text.length - 1 : text.length + 1;
      timeoutId = window.setTimeout(
        () => setText(currentWord.slice(0, nextLength)),
        isDeleting ? deleteSpeed : typeSpeed
      );
    }

    return () => window.clearTimeout(timeoutId);
  }, [words, wordIndex, text, isDeleting, typeSpeed, deleteSpeed, pauseMs]);

  return text;
}
