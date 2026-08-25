import { useEffect, useRef, useState } from "react";

/**
 * Subtle desktop-only custom cursor: a fine gold dot with a trailing ring.
 * Expands over interactive elements and shows VIEW over product cards
 * (elements marked with data-cursor="view"). Disabled on touch devices
 * and when reduced motion is preferred.
 */
export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [mode, setMode] = useState<"default" | "link" | "view">("default");

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;
    setEnabled(true);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    let x = -100;
    let y = -100;
    let rx = -100;
    let ry = -100;
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      x = e.clientX;
      y = e.clientY;
      const target = (e.target as HTMLElement | null)?.closest(
        "a, button, [data-cursor]",
      ) as HTMLElement | null;
      if (target?.dataset["cursor"] === "view") setMode("view");
      else if (target) setMode("link");
      else setMode("default");
    };

    const tick = () => {
      rx += (x - rx) * 0.16;
      ry += (y - ry) * 0.16;
      if (dotRef.current) dotRef.current.style.transform = `translate(${x}px, ${y}px)`;
      if (ringRef.current) ringRef.current.style.transform = `translate(${rx}px, ${ry}px)`;
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, [enabled]);

  if (!enabled) return null;

  const ringSize = mode === "view" ? 72 : mode === "link" ? 44 : 32;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[90] hidden lg:block">
      <div ref={dotRef} className="absolute -left-[3px] -top-[3px]">
        <div className="h-1.5 w-1.5 rounded-full bg-primary" />
      </div>
      <div
        ref={ringRef}
        className="absolute"
        style={{ left: -ringSize / 2, top: -ringSize / 2 }}
      >
        <div
          className="flex items-center justify-center rounded-full border border-primary/50 transition-all duration-300"
          style={{
            width: ringSize,
            height: ringSize,
            backgroundColor: mode === "view" ? "oklch(0.78 0.115 82 / 12%)" : "transparent",
          }}
        >
          {mode === "view" && (
            <span className="text-[9px] font-medium tracking-[0.3em] text-primary">VIEW</span>
          )}
        </div>
      </div>
    </div>
  );
}
