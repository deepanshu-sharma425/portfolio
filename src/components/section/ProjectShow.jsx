import { useRef } from "react";
import Titleheader from "../Titleheader";
import { gsap, useGSAP, MOTION_OK } from "../../lib/motion";

const projects = [
  {
    name: "FLUX",
    desc: "A streetwear shopping site with an AI bot to help you shop.",
    tags: ["Next.js", "Framer Motion", "Tailwind CSS"],
    href: "https://flux-drab.vercel.app/",
    img: "/images/projects/flux.webp",
  },
  {
    name: "Meal Mind",
    desc: "Log your daily calories and find recipes for a healthier lifestyle.",
    tags: ["Next.js", "JavaScript", "Tailwind CSS", "Framer Motion"],
    href: "https://meal-mind-chi.vercel.app/",
    img: "/images/projects/meal-mind.webp",
  },
  {
    name: "Job Portal",
    desc: "Connects job seekers with job providers: browse and apply on one side, post and manage jobs on the other.",
    tags: ["React", "Node.js", "MongoDB"],
    href: "https://job-portal-five-henna.vercel.app/",
    img: "/images/projects/job-portal.webp",
  },
];

const ProjectShow = () => {
  const root = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      const panels = gsap.utils.toArray(".project");

      mm.add(MOTION_OK, () => {
        panels.forEach((panel) => {
          gsap.fromTo(
            panel.querySelector("img"),
            { scale: 1.18 },
            {
              scale: 1,
              ease: "none",
              scrollTrigger: { trigger: panel, start: "top bottom", end: "top 10%", scrub: true },
            }
          );
          gsap.from(panel.querySelectorAll(".project-text > *"), {
            autoAlpha: 0,
            y: 36,
            stagger: 0.09,
            scrollTrigger: { trigger: panel, start: "top 75%" },
          });
        });
      });

      // Panels are sticky here, so each one sinks back as the next slides over it.
      mm.add(`${MOTION_OK} and (min-width: 1024px) and (min-height: 640px)`, () => {
        panels.slice(0, -1).forEach((panel, i) => {
          const face = panel.querySelector(".project-panel");
          gsap.fromTo(face, { scale: 1, "--shade": 0 }, {
            scale: 0.92,
            "--shade": 0.6,
            ease: "none",
            scrollTrigger: {
              trigger: panels[i + 1],
              start: "top bottom",
              end: "top 12%",
              scrub: true,
            },
          });
        });
      });

      // "Visit site" badge trails the pointer over a screenshot.
      mm.add(`${MOTION_OK} and (pointer: fine)`, () => {
        const cleanups = panels.map((panel) => {
          const shot = panel.querySelector(".project-shot");
          const badge = panel.querySelector(".project-badge");
          gsap.set(badge, { xPercent: -50, yPercent: -50, scale: 0, autoAlpha: 1 });
          const x = gsap.quickTo(badge, "x", { duration: 0.45 });
          const y = gsap.quickTo(badge, "y", { duration: 0.45 });
          const place = (e, instant) => {
            const box = shot.getBoundingClientRect();
            const k = shot.offsetWidth / box.width;
            const px = (e.clientX - box.left) * k;
            const py = (e.clientY - box.top) * k;
            x(px, instant ? px : undefined);
            y(py, instant ? py : undefined);
          };
          const enter = (e) => {
            place(e, true);
            gsap.to(badge, { scale: 1, duration: 0.4, ease: "back.out(1.6)", overwrite: "auto" });
          };
          const move = (e) => place(e);
          const leave = () => gsap.to(badge, { scale: 0, duration: 0.3, overwrite: "auto" });
          shot.addEventListener("pointerenter", enter);
          shot.addEventListener("pointermove", move);
          shot.addEventListener("pointerleave", leave);
          return () => {
            shot.removeEventListener("pointerenter", enter);
            shot.removeEventListener("pointermove", move);
            shot.removeEventListener("pointerleave", leave);
          };
        });
        return () => cleanups.forEach((fn) => fn());
      });
    },
    { scope: root }
  );

  return (
    <section id="work" ref={root} className="section shell">
      <Titleheader title="Projects" sub="Three things I’ve built. All of them are live, so go and try them." />

      <div className="project-stack">
        {projects.map((project) => (
          <article key={project.name} className="project">
            <div className="project-panel">
              <div className="project-text">
                <h3>{project.name}</h3>
                <p>{project.desc}</p>
                <p className="project-tags">{project.tags.join(", ")}</p>
                <a className="text-link" href={project.href} target="_blank" rel="noopener noreferrer">
                  Visit {project.name}
                </a>
              </div>
              {/* Pointer shortcut only; the text link above is the accessible one. */}
              <a
                className="project-shot"
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={-1}
                aria-hidden="true"
              >
                <img src={project.img} width="1800" height="985" alt="" loading="lazy" />
                <span className="project-badge">Visit site</span>
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default ProjectShow;
