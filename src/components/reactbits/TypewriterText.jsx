import React, { useState, useEffect } from 'react';

export default function TypewriterText({ 
  words = ["Matheus Felipe", "Criador de Sites Modernos", "UI/UX & High Conversion"], 
  typingSpeed = 100, 
  deletingSpeed = 50, 
  pauseDuration = 2500,
  className = "" 
}) {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const fullWord = words[currentWordIndex];

    let timer;
    if (isDeleting) {
      timer = setTimeout(() => {
        setCurrentText((prev) => fullWord.substring(0, prev.length - 1));
        if (currentText.length === 0) {
          setIsDeleting(false);
          setCurrentWordIndex((prev) => (prev + 1) % words.length);
        }
      }, deletingSpeed);
    } else {
      timer = setTimeout(() => {
        setCurrentText((prev) => fullWord.substring(0, prev.length + 1));
        if (currentText.length === fullWord.length) {
          timer = setTimeout(() => {
            setIsDeleting(true);
          }, pauseDuration);
        }
      }, typingSpeed);
    }

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentWordIndex, words, typingSpeed, deletingSpeed, pauseDuration]);

  return (
    <span className={`inline-flex items-center ${className}`}>
      <span>{currentText}</span>
      <span className="inline-block w-[2px] h-[1.1em] bg-white ml-1 animate-pulse" />
    </span>
  );
}
