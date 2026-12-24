import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);
gsap.defaults({ ease: "power3.out", duration: 1 });

export const MOTION_OK = "(prefers-reduced-motion: no-preference)";
export const prefersReducedMotion = () => !window.matchMedia(MOTION_OK).matches;

export { gsap, ScrollTrigger, SplitText, useGSAP };
