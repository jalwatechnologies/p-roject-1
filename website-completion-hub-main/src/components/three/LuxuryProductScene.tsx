import { Suspense, lazy, useEffect, useRef, useState } from "react";
import type { SceneProps } from "./SceneCanvas";

const SceneCanvas = lazy(() => import("./SceneCanvas"));

function webglAvailable() {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") || canvas.getContext("webgl")),
    );
  } catch {
    return false;
  }
}

interface Props extends Omit<SceneProps, "progress" | "lite"> {
  /** Premium photography shown while loading, on mobile-lite fallback and without WebGL. */
  fallbackImage: string;
  fallbackAlt: string;
  className?: string;
  /** Drive rotation/camera from the section's scroll progress. */
  scrollDriven?: boolean;
  priority?: boolean;
}

/**
 * Lazy, in-view, WebGL-guarded 3D product stage.
 * Never renders an empty box: premium photography is always behind the canvas.
 */
export function LuxuryProductScene({
  kind,
  modelUrl,
  fallbackImage,
  fallbackAlt,
  className = "",
  scrollDriven = true,
  priority = false,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [enabled, setEnabled] = useState(false);
  const [lite, setLite] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const smallScreen = window.matchMedia("(max-width: 1024px)").matches;
    setLite(smallScreen);
    setEnabled(webglAvailable() && !reduced);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => entry && setVisible(entry.isIntersecting),
      { rootMargin: "200px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!scrollDriven || !visible) return;
    let raf = 0;
    const update = () => {
      const el = ref.current;
      if (el) {
        const rect = el.getBoundingClientRect();
        const total = rect.height + window.innerHeight;
        const p = Math.min(1, Math.max(0, (window.innerHeight - rect.top) / total));
        setProgress(p);
      }
      raf = 0;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [scrollDriven, visible]);

  const active = enabled && (visible || priority);

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <img
        src={fallbackImage}
        alt={fallbackAlt}
        loading={priority ? "eager" : "lazy"}
        className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-1000 ${
          active ? "opacity-0" : "opacity-100"
        }`}
      />
      <div
        aria-hidden={!active}
        className={`absolute inset-0 transition-opacity duration-1000 ${
          active ? "opacity-100" : "opacity-0"
        }`}
      >
        {active && (
          <Suspense fallback={null}>
            <SceneCanvas
              kind={kind}
              {...(modelUrl ? { modelUrl } : {})}
              progress={progress}
              lite={lite}
            />
          </Suspense>
        )}
      </div>
    </div>
  );
}

export default LuxuryProductScene;
