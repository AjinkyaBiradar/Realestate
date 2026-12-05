"use client";

import { useEffect } from "react";

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    // Skip Lenis on mobile or when user prefers reduced motion
    if (
      window.innerWidth < 768 ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    let cancelled = false;
    let animId = 0;
    let lenisInstance: {
      raf: (t: number) => void;
      stop: () => void;
      start: () => void;
      scrollTo: (target: HTMLElement, opts: { offset: number; duration: number }) => void;
      destroy: () => void;
    } | null = null;
    let observer: MutationObserver | null = null;

    function handleClick(e: MouseEvent) {
      if (!lenisInstance) return;
      const target = (e.target as HTMLElement).closest("a");
      if (!target) return;
      const href = target.getAttribute("href");
      if (href && href.startsWith("#") && href.length > 1) {
        const el = document.querySelector(href);
        if (el) {
          e.preventDefault();
          lenisInstance.scrollTo(el as HTMLElement, { offset: -70, duration: 1.0 });
        }
      }
    }

    const schedule =
      window.requestIdleCallback || ((cb: () => void) => window.setTimeout(cb, 800));

    schedule(async () => {
      const { default: Lenis } = await import("lenis");
      if (cancelled) return;

      const lenis = new Lenis({
        duration: 0.9,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: "vertical",
        gestureOrientation: "vertical",
        smoothWheel: true,
        wheelMultiplier: 1.15,
        touchMultiplier: 1.2,
      });

      lenisInstance = lenis;
      (window as unknown as { __lenis?: typeof lenis }).__lenis = lenis;

      observer = new MutationObserver(() => {
        if (document.documentElement.style.overflow === "hidden") {
          lenis.stop();
        } else {
          lenis.start();
        }
      });
      observer.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["style"],
      });

      function raf(time: number) {
        lenis.raf(time);
        animId = requestAnimationFrame(raf);
      }
      animId = requestAnimationFrame(raf);

      document.addEventListener("click", handleClick);
    });

    return () => {
      cancelled = true;
      if (animId) cancelAnimationFrame(animId);
      document.removeEventListener("click", handleClick);
      observer?.disconnect();
      lenisInstance?.destroy();
    };
  }, []);

  return <>{children}</>;
}
