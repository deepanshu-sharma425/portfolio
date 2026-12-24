import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "../lib/motion";

// Renders a link when given `href`, otherwise a real <button>.
const Button = ({ text, className = "", href, ...props }) => {
  const ref = useRef(null);
  const Tag = href ? "a" : "button";

  useGSAP(() => {
    gsap.matchMedia().add(`${MOTION_OK} and (pointer: fine)`, () => {
      const el = ref.current;
      const x = gsap.quickTo(el, "x", { duration: 0.5 });
      const y = gsap.quickTo(el, "y", { duration: 0.5 });
      const move = (e) => {
        const box = el.getBoundingClientRect();
        x((e.clientX - box.left - box.width / 2) * 0.18);
        y((e.clientY - box.top - box.height / 2) * 0.25);
      };
      const leave = () => {
        x(0);
        y(0);
      };
      el.addEventListener("pointermove", move);
      el.addEventListener("pointerleave", leave);
      return () => {
        el.removeEventListener("pointermove", move);
        el.removeEventListener("pointerleave", leave);
      };
    });
  });

  return (
    <Tag ref={ref} href={href} className={`cta ${className}`} {...props}>
      <span className="cta-roll">
        <span>{text}</span>
        <span aria-hidden="true">{text}</span>
      </span>
    </Tag>
  );
};

export default Button;
