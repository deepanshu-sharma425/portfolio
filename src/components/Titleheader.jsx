import { useRef } from "react";
import { gsap, SplitText, useGSAP, MOTION_OK } from "../lib/motion";

// Section heading whose lines rise out of a mask as it scrolls into view.
const Titleheader = ({ title, sub }) => {
  const root = useRef(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        const split = SplitText.create(".section-title", {
          type: "lines",
          mask: "lines",
          linesClass: "split-line",
          autoSplit: true,
          onSplit: (self) =>
            gsap.from(self.lines, {
              yPercent: 110,
              duration: 1.2,
              ease: "expo.out",
              stagger: 0.1,
              scrollTrigger: { trigger: root.current, start: "top 82%" },
            }),
        });
        gsap.from(".section-sub", {
          autoAlpha: 0,
          y: 24,
          delay: 0.25,
          scrollTrigger: { trigger: root.current, start: "top 82%" },
        });
        return () => split.revert();
      });
    },
    { scope: root }
  );

  return (
    <div ref={root} className="section-head">
      <h2 className="section-title">{title}</h2>
      {sub && <p className="section-sub">{sub}</p>}
    </div>
  );
};

export default Titleheader;
