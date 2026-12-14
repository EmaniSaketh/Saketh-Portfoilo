"use client";

import { useEffect, useRef, type ReactNode } from "react";

type Callback = () => void;

const callbacks = new Map<Element, Callback>();
let observer: IntersectionObserver | null = null;

function sharedObserver(): IntersectionObserver {
  if (!observer) {
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const cb = callbacks.get(entry.target);
          callbacks.delete(entry.target);
          observer?.unobserve(entry.target);
          cb?.();
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.06 },
    );
  }
  return observer;
}

type RevealProps = {
  children: ReactNode;
  /** Stagger in milliseconds. */
  delay?: number;
  className?: string;
  id?: string;
};

/**
 * Fades and lifts its children in once they enter the viewport.
 * Falls back to visible when JS or motion is unavailable.
 */
export function Reveal({ children, delay = 0, className = "", id }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.classList.add("is-in");
      return;
    }

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.95) {
      el.classList.add("is-in");
      return;
    }

    const cb = () => el.classList.add("is-in");
    callbacks.set(el, cb);
    sharedObserver().observe(el);

    return () => {
      callbacks.delete(el);
      observer?.unobserve(el);
    };
  }, []);

  return (
    <div
      ref={ref}
      id={id}
      data-reveal
      className={className}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}
