import React from "react";
import TitleHeader from "../Titleheader";

const nene = [
  {
    name: "React",
    imgPath: "/images/logos/react.png",
  },
  {
    name: "Python",
    imgPath: "/images/logos/python.svg",
  },
  {
    name: "Express JS",
    imgPath: "/images/logos/node.png",
  },
  {
    name: "Next JS",
    imgPath: "/images/logos/three.png",
  },
  {
    name: "SQL",
    imgPath: "/images/logos/git.svg",
  },
  {
    name: "Mongo DB",
    imgPath: "/images/logos/python.svg",
  },
  {
    name: "Framer Motion",
    imgPath: "/images/logos/node.png",
  },
  {
    name: "Tawilwind Css",
    imgPath: "/images/logos/three.png",
  },
  {
    name: "Framer Motion",
    imgPath: "/images/logos/git.svg",
  },
];

const Skills = () => {
  return (
    <div id="skills" className="flex-center section-padding">
      <div className="w-full h-full md:px-10 px-5">
        <TitleHeader
          title="Key Skills"
          sub="🤝 What I Bring to the Table"
        />

        <div className="tech-grid">
          {nene.map((tech, index) => (
            <div
              key={index}
              className="card-border tech-card overflow-hidden group xl:rounded-full rounded-lg"
            >
              {/* Background hover animation wrapper (matches original nesting) */}
              <div className="tech-card-animated-bg" />

              {/* Card content wrapper */}
              <div className="tech-card-content">
                {/* Icon wrapper (image instead of 3D model) */}
                <div className="tech-icon-wrapper">
                  <img
                    src={tech.imgPath}
                    alt={tech.name}
                    className="object-contain w-full h-full"
                    loading="lazy"
                  />
                </div>

                {/* Text wrapper */}
                <div className="padding-x w-full">
                  <p>{tech.name}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Skills;
