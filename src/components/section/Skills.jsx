import { useRef } from "react";
import Titleheader from "../Titleheader";
import { gsap, useGSAP, MOTION_OK } from "../../lib/motion";

const skills = [
  { name: "React", imgPath: "/images/logos/react.png" },
  { name: "Next.js", imgPath: "/images/next.png" },
  { name: "Tailwind CSS", imgPath: "/images/tail.png" },
  { name: "Framer Motion", imgPath: "/images/framer.png" },
  { name: "Node.js", imgPath: "/images/logos/node.png" },
  { name: "Express", imgPath: "/images/exp.png" },
  { name: "MongoDB", imgPath: "/images/mongo.png" },
  { name: "MySQL", imgPath: "/images/my.png", zoom: 1.6 },
  { name: "Python", imgPath: "/images/logos/python.svg" },
];

const Skills = () => {
  const root = useRef(null);
  const grid = useRef(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        const scrollTrigger = { trigger: grid.current, start: "top 78%" };
        const stagger = { each: 0.07, from: "center", grid: "auto" };
        gsap.from(".skill", { autoAlpha: 0, scale: 0.86, duration: 0.9, stagger, scrollTrigger });
        gsap.from(".skill img", {
          y: 50,
          rotation: -14,
          duration: 1.1,
          ease: "back.out(1.5)",
          stagger,
          scrollTrigger,
        });
      });
    },
    { scope: root }
  );

  // Every tile gets the pointer in its own coordinates, so one glow spans the whole grid.
  const handlePointerMove = (e) => {
    for (const tile of grid.current.children) {
      const box = tile.getBoundingClientRect();
      tile.style.setProperty("--x", `${e.clientX - box.left}px`);
      tile.style.setProperty("--y", `${e.clientY - box.top}px`);
    }
  };

  return (
    <section id="skills" ref={root} className="section shell skills">
      <div className="skills-head">
        <Titleheader title="Key skills" sub="What I bring to the table, from the interface down to the database." />
      </div>
      <ul ref={grid} className="skill-grid" onPointerMove={handlePointerMove}>
        {skills.map((skill) => (
          <li key={skill.name} className="skill">
            <img src={skill.imgPath} alt="" loading="lazy" style={{ scale: skill.zoom }} />
            <span>{skill.name}</span>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default Skills;
