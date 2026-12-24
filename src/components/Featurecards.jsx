import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "../lib/motion";

const promises = [
  {
    title: "Quality focus",
    desc: "Delivering high-quality results while maintaining attention to every detail.",
  },
  {
    title: "Reliable communication",
    desc: "Keeping you updated at every step to ensure transparency and clarity.",
  },
  {
    title: "On-time delivery",
    desc: "Making sure projects are completed on schedule, with quality.",
  },
];

const Featurecards = () => {
  const root = useRef(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        gsap.utils.toArray(".promise").forEach((row) => {
          // Each row lights up as it is read, like a lamp being switched on.
          gsap
            .timeline({
              defaults: { ease: "none" },
              scrollTrigger: { trigger: row, start: "top 88%", end: "top 48%", scrub: 0.6 },
            })
            .from(row.querySelector(".promise-rule"), { scaleX: 0 }, 0)
            .from(row.querySelector("h3"), { opacity: 0.16, x: -16 }, 0)
            .from(row.querySelector("p"), { opacity: 0, y: 24 }, 0.15);
        });
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} className="section shell" aria-label="How I work">
      {promises.map((item) => (
        <div key={item.title} className="promise">
          <span className="promise-rule" />
          <h3>{item.title}</h3>
          <p>{item.desc}</p>
        </div>
      ))}
    </section>
  );
};

export default Featurecards;
