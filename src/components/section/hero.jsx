import { lazy, Suspense, useRef } from "react";
import Button from "../button";
import { gsap, useGSAP, MOTION_OK } from "../../lib/motion";

const HeroExperience = lazy(() => import("../heromodels/HeroExperience"));

const words = ["ideas", "concepts", "designs", "code"];

const Hero = () => {
  const root = useRef(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        gsap
          .timeline({ defaults: { ease: "expo.out", duration: 1.4 } })
          .from(".hero-line > *", { yPercent: 115, stagger: 0.11, delay: 0.15 })
          .from(".hero-copy > *", { autoAlpha: 0, y: 28, stagger: 0.12, duration: 1 }, 0.8);

        // Rotating word: each one rolls up and out as the next rolls in.
        const items = gsap.utils.toArray(".rotator-word");
        gsap.set(items, { autoAlpha: 1, yPercent: (i) => (i ? 115 : 0) });
        const loop = gsap.timeline({
          repeat: -1,
          delay: 2.2,
          defaults: { duration: 0.9, ease: "expo.inOut" },
        });
        items.forEach((item, i) => {
          const next = items[(i + 1) % items.length];
          loop
            .to(item, { yPercent: -115 }, i * 2.4)
            .fromTo(next, { yPercent: 115 }, { yPercent: 0, immediateRender: false }, i * 2.4);
        });
        loop.to({}, { duration: 1.5 });

        // Leaving the room: copy drifts up faster than the scene behind it.
        const scrollTrigger = {
          trigger: root.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        };
        gsap.to(".hero-content", { yPercent: -22, autoAlpha: 0, ease: "none", scrollTrigger });
        gsap.to(".hero-scene", { yPercent: 14, ease: "none", scrollTrigger });
      });
    },
    { scope: root }
  );

  return (
    <section id="hero" ref={root} className="hero">
      <div className="hero-scene" aria-hidden="true">
        <Suspense fallback={null}>
          <HeroExperience />
        </Suspense>
      </div>

      <div className="hero-content shell">
        <h1 className="hero-title">
          <span className="sr-only">I build ideas, concepts, designs and code that live on the web</span>
          <span aria-hidden="true">
            <span className="hero-line"><span>I build</span></span>
            <span className="hero-line">
              <span className="rotator">
                {words.map((word) => (
                  <span key={word} className="rotator-word">
                    {word}
                  </span>
                ))}
              </span>
            </span>
            <span className="hero-line"><span>that live</span></span>
            <span className="hero-line"><span>on the web</span></span>
          </span>
        </h1>

        <div className="hero-copy">
          <p>
            I’m Deepanshu, a full stack developer. I design and develop end-to-end web
            solutions using modern front-end and back-end technologies.
          </p>
          <Button text="See my work" href="#work" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
