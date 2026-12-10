import React, { useState, useEffect } from "react";

interface LoaderProps {
  onFinished?: () => void;
}

const SESSION_KEY = "moise_portfolio_intro_seen";

/**
 * Brief editorial intro curtain shown once per browser session.
 * Respects reduced-motion preferences and avoids blocking repeat navigations.
 */
const Loader: React.FC<LoaderProps> = ({ onFinished }) => {
  const [progress, setProgress] = useState(0);
  const [isFadingOut, setIsFadingOut] = useState(false);
  const [isMounted, setIsMounted] = useState(() => {
    try {
      return !sessionStorage.getItem(SESSION_KEY);
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (!isMounted) {
      onFinished?.();
      return;
    }

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
      try {
        sessionStorage.setItem(SESSION_KEY, "1");
      } catch {
        // Ignore storage errors in restricted environments
      }
      setIsMounted(false);
      onFinished?.();
      return;
    }

    const raf1 = requestAnimationFrame(() => setProgress(100));
    const fadeTimer = setTimeout(() => setIsFadingOut(true), 480);
    const doneTimer = setTimeout(() => {
      try {
        sessionStorage.setItem(SESSION_KEY, "1");
      } catch {
        // Ignore storage errors
      }
      setIsMounted(false);
      onFinished?.();
    }, 880);

    return () => {
      cancelAnimationFrame(raf1);
      clearTimeout(fadeTimer);
      clearTimeout(doneTimer);
    };
  }, [isMounted, onFinished]);

  if (!isMounted) return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-background transition-opacity duration-500 ease-out pointer-events-none ${
        isFadingOut ? "opacity-0" : "opacity-100"
      }`}
    >
      <div className="flex flex-col items-center gap-5 px-6">
        <p className="font-serif italic text-3xl sm:text-4xl text-primary tracking-tight">
          MOISE<span className="not-italic text-foreground/40 text-xl ml-1">.dev</span>
        </p>
        <div className="w-44 h-px bg-primary/15 overflow-hidden">
          <div
            className="h-full bg-primary transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
};

export default Loader;
