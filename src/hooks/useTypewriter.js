import { useEffect, useState } from 'react';

export const useTypewriter = (
  words,
  typingSpeed = 90,
  deletingSpeed = 45,
  pause = 1600
) => {
  const [wordIndex, setWordIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (!words.length) {
      return undefined;
    }

    const currentWord = words[wordIndex % words.length];
    const isWordComplete = displayText === currentWord;

    const nextStep = () => {
      if (isDeleting) {
        const nextValue = currentWord.slice(0, displayText.length - 1);
        setDisplayText(nextValue);

        if (nextValue.length === 0) {
          setIsDeleting(false);
          setWordIndex((currentIndex) => (currentIndex + 1) % words.length);
        }

        return;
      }

      const nextValue = currentWord.slice(0, displayText.length + 1);
      setDisplayText(nextValue);

      if (nextValue === currentWord) {
        setIsDeleting(true);
      }
    };

    const timeout = window.setTimeout(
      nextStep,
      isWordComplete ? pause : isDeleting ? deletingSpeed : typingSpeed
    );

    return () => window.clearTimeout(timeout);
  }, [deletingSpeed, displayText, isDeleting, pause, typingSpeed, wordIndex, words]);

  return displayText || words[0] || '';
};
