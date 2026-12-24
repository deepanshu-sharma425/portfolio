import { useRef, useState } from "react";
import { gsap, ScrollTrigger, useGSAP, MOTION_OK } from "../lib/motion";
import ThemeToggle from "./ThemeToggle";

const links = [
  { name: "Work", id: "work" },
  { name: "Skills", id: "skills" },
  { name: "Contact", id: "contact" },
];

const Navbar = () => {
  const root = useRef(null);
  const [active, setActive] = useState(null);

  useGSAP(() => {
    const header = root.current;

    ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => {
        header.classList.toggle("is-scrolled", self.scroll() > 40);
        header.classList.toggle(
          "is-hidden",
          self.direction === 1 && self.scroll() > window.innerHeight * 0.6
        );
      },
    });

    links.forEach(({ id }) =>
      ScrollTrigger.create({
        trigger: `#${id}`,
        start: "top 50%",
        end: "bottom 50%",
        onToggle: (self) =>
          setActive((current) => (self.isActive ? id : current === id ? null : current)),
      })
    );

    // The contact section is daylight, so the bar switches to dark ink over it.
    ScrollTrigger.create({
      trigger: "#contact",
      start: "top 40px",
      end: "max",
      toggleClass: { targets: header, className: "is-day" },
    });

    gsap.matchMedia().add(MOTION_OK, () => {
      gsap.from(".navbar-inner > *", { autoAlpha: 0, y: -20, stagger: 0.1, delay: 0.9 });
    });
  });

  return (
    <header ref={root} className="navbar">
      <div className="navbar-inner">
        <a className="logo" href="#hero">Deepanshu</a>
        <div className="navbar-end">
          <nav aria-label="Sections">
            <ul>
              {links.map(({ name, id }) => (
                <li key={id}>
                  <a href={`#${id}`} aria-current={active === id ? "true" : undefined}>
                    {name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
};

export default Navbar;
