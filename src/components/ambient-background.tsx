"use client";

import { useEffect, useRef } from "react";

/**
 * Ambient background that leans toward the pointer.
 *
 * It sits behind everything (`-z-10`), is `pointer-events-none`, and only ever
 * moves two blurred colour fields a few dozen pixels. Nothing is drawn over
 * text or images, so readability is unaffected.
 */
export function AmbientBackground() {
  const limeRef = useRef<HTMLDivElement>(null);
  const violetRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const lime = limeRef.current;
    const violet = violetRef.current;
    if (!lime || !violet) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let targetX = 0;
    let targetY = 0;
    let limeX = 0;
    let limeY = 0;
    let violetX = 0;
    let violetY = 0;
    let frame = 0;
    let running = false;
    let settled = 0;

    const tick = () => {
      frame = 0;
      limeX += (targetX - limeX) * 0.045;
      limeY += (targetY - limeY) * 0.045;
      violetX += (-targetX * 0.8 - violetX) * 0.03;
      violetY += (-targetY * 0.8 - violetY) * 0.03;

      lime.style.transform = `translate3d(${limeX.toFixed(2)}px, ${limeY.toFixed(2)}px, 0)`;
      violet.style.transform = `translate3d(${violetX.toFixed(2)}px, ${violetY.toFixed(2)}px, 0)`;

      const done =
        Math.abs(targetX - limeX) < 0.5 && Math.abs(targetY - limeY) < 0.5;
      settled = done ? settled + 1 : 0;

      // stop work once it has caught up; pointermove restarts it
      if (settled > 40) {
        running = false;
        return;
      }
      frame = requestAnimationFrame(tick);
    };

    const start = () => {
      if (running) return;
      running = true;
      settled = 0;
      frame = requestAnimationFrame(tick);
    };

    const onMove = (event: PointerEvent) => {
      const nx = event.clientX / window.innerWidth - 0.5;
      const ny = event.clientY / window.innerHeight - 0.5;
      targetX = nx * 64;
      targetY = ny * 44;
      start();
    };

    window.addEventListener("pointermove", onMove, { passive: true });

    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <div
        ref={limeRef}
        className="absolute -top-[160px] right-[4%] h-[620px] w-[620px] rounded-full blur-[120px]"
        style={{
          background: "radial-gradient(circle, #C2F542 0%, transparent 68%)",
          opacity: 0.1,
          willChange: "transform",
        }}
      />
      <div
        ref={violetRef}
        className="absolute bottom-[6%] -left-[140px] h-[520px] w-[520px] rounded-full blur-[110px]"
        style={{
          background: "radial-gradient(circle, #B497CF 0%, transparent 68%)",
          opacity: 0.09,
          willChange: "transform",
        }}
      />
      {/* compositor-only drift, so the background is never completely static */}
      <div
        className="absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[130px] motion-safe:animate-[ambient_28s_ease-in-out_infinite]"
        style={{
          background: "radial-gradient(circle, #C2F542 0%, transparent 70%)",
          opacity: 0.05,
        }}
      />
    </div>
  );
}
