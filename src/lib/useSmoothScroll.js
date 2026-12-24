import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { gsap, ScrollTrigger, prefersReducedMotion } from "./motion";

// Eases wheel scrolling and keeps it on the same clock as ScrollTrigger.
export const useSmoothScroll = () => {
  useEffect(() => {
    // Text reflows once the webfont arrives, so trigger positions must be re-measured.
    document.fonts.ready.then(() => ScrollTrigger.refresh());

    if (prefersReducedMotion()) return;

    const lenis = new Lenis({ lerp: 0.11, anchors: true });
    const tick = (time) => lenis.raf(time * 1000);

    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      gsap.ticker.lagSmoothing(500, 33);
      lenis.destroy();
    };
  }, []);
};
