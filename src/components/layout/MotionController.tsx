import Lenis from "lenis";
import { usePathname } from "@/lib/next-navigation";
import { useEffect, useRef } from "react";
import { ScrollTrigger, gsap, prefersReducedMotion } from "@/animations/gsap";
import { initScrollAnimations } from "@/animations/scrollAnimations";

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

/** Owns smooth scrolling and declarative scroll animations for the current route. */
export function MotionController() {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);

  // Lenis lifecycle (once per app session).
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const lenis = new Lenis({ lerp: 0.11, anchors: { offset: -40 }, autoRaf: false });
    lenisRef.current = lenis;
    window.__lenis = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
      lenisRef.current = null;
      delete window.__lenis;
    };
  }, []);

  // Per-route animations with full cleanup.
  useEffect(() => {
    const main = document.getElementById("main");
    if (!main) return;

    if (window.location.hash) {
      const target = document.querySelector(window.location.hash);
      if (target) {
        window.setTimeout(() => {
          if (lenisRef.current) lenisRef.current.scrollTo(target as HTMLElement, { offset: -40, immediate: true });
          else target.scrollIntoView();
        }, 60);
      }
    } else {
      lenisRef.current?.scrollTo(0, { immediate: true });
    }

    // Scope to <body> so persistent layout chrome (footer wordmark) is animated too.
    const cleanup = initScrollAnimations(document.body);
    return () => cleanup();
  }, [pathname]);

  return null;
}
