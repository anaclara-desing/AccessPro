import React, { createContext, useContext, useState, useEffect } from 'react';

interface AccessibilityContextType {
  fontSize: number;
  increaseFontSize: () => void;
  decreaseFontSize: () => void;
  resetFontSize: () => void;
  highContrast: boolean;
  toggleHighContrast: () => void;
  readAloud: boolean;
  isPaused: boolean;
  toggleReadAloud: () => void;
  startReadAloud: () => void;
  pauseReadAloud: () => void;
  resumeReadAloud: () => void;
  stopReadAloud: () => void;
}

const AccessibilityContext = createContext<AccessibilityContextType | undefined>(undefined);

export function AccessibilityProvider({ children }: { children: React.ReactNode }) {
  const [fontSize, setFontSize] = useState(16);
  const [highContrast, setHighContrast] = useState(false);
  const [readAloud, setReadAloud] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    document.documentElement.style.setProperty('--font-size', `${fontSize}px`);
  }, [fontSize]);

  useEffect(() => {
    if (highContrast) {
      document.documentElement.classList.add('high-contrast');
    } else {
      document.documentElement.classList.remove('high-contrast');
    }
  }, [highContrast]);

  useEffect(() => {
    if (!('speechSynthesis' in window)) {
      return;
    }

    if (readAloud) {
      const content = document.body.innerText || '';
      const sanitized = content.replace(/\s+/g, ' ').trim();
      const utterance = new SpeechSynthesisUtterance(sanitized);
      utterance.lang = 'pt-BR';
      utterance.rate = 1;
      utterance.pitch = 1;
      utterance.onend = () => {
        setReadAloud(false);
        setIsPaused(false);
      };

      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(utterance);
    } else {
      window.speechSynthesis.cancel();
    }

    return () => {
      window.speechSynthesis.cancel();
    };
  }, [readAloud]);

  const increaseFontSize = () => setFontSize(prev => Math.min(prev + 2, 24));
  const decreaseFontSize = () => setFontSize(prev => Math.max(prev - 2, 12));
  const resetFontSize = () => setFontSize(16);
  const toggleHighContrast = () => setHighContrast(prev => !prev);

  const startReadAloud = () => {
    setIsPaused(false);
    setReadAloud(true);
  };

  const pauseReadAloud = () => {
    if ('speechSynthesis' in window && window.speechSynthesis.speaking) {
      window.speechSynthesis.pause();
      setIsPaused(true);
    }
  };

  const resumeReadAloud = () => {
    if ('speechSynthesis' in window && window.speechSynthesis.paused) {
      window.speechSynthesis.resume();
      setIsPaused(false);
    }
  };

  const stopReadAloud = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setReadAloud(false);
    setIsPaused(false);
  };

  const toggleReadAloud = () => {
    if (readAloud && !isPaused) {
      stopReadAloud();
      return;
    }

    startReadAloud();
  };

  return (
    <AccessibilityContext.Provider
      value={{
        fontSize,
        increaseFontSize,
        decreaseFontSize,
        resetFontSize,
        highContrast,
        toggleHighContrast,
        readAloud,
        isPaused,
        toggleReadAloud,
        startReadAloud,
        pauseReadAloud,
        resumeReadAloud,
        stopReadAloud,
      }}
    >
      {children}
    </AccessibilityContext.Provider>
  );
}

export function useAccessibility() {
  const context = useContext(AccessibilityContext);
  if (!context) {
    throw new Error('useAccessibility must be used within AccessibilityProvider');
  }
  return context;
}
