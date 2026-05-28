import { useState } from "react";
import { motion } from "framer-motion";
import TitleHeader from "../Titleheader";

const skills = [
  { name: "React", imgPath: "/images/logos/react.png", color: "#61DAFB" },
  { name: "Python", imgPath: "/images/logos/python.svg", color: "#3776AB" },
  { name: "Express JS", imgPath: "/images/exp.png", color: "#68A063" },
  { name: "Next JS", imgPath: "/images/next.png", color: "#ffffff" },
  { name: "SQL", imgPath: "/images/my.png", color: "#4479A1" },
  { name: "Mongo DB", imgPath: "/images/mongo.png", color: "#47A248" },
  { name: "Node JS", imgPath: "/images/logos/node.png", color: "#339933" },
  { name: "Tailwind CSS", imgPath: "/images/tail.png", color: "#06B6D4" },
  { name: "Framer Motion", imgPath: "/images/framer.png", color: "#BB4BFF" },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] },
  },
};

function SkillCard({ skill }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      variants={cardVariants}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      whileHover={{ y: -8, scale: 1.03 }}
      className="group relative rounded-2xl overflow-hidden cursor-pointer"
      style={{
        border: "1px solid rgba(255,255,255,0.06)",
        background: "rgba(14,14,16,0.8)",
      }}
    >
      {/* Colored glow on hover */}
      <motion.div
        className="absolute -inset-2 rounded-2xl blur-2xl"
        style={{ backgroundColor: skill.color }}
        animate={{ opacity: isHovered ? 0.15 : 0 }}
        transition={{ duration: 0.4 }}
      />

      {/* Accent border on hover */}
      <motion.div
        className="absolute inset-0 rounded-2xl"
        style={{
          border: `1px solid ${skill.color}`,
          opacity: isHovered ? 0.4 : 0,
          transition: "opacity 0.3s",
        }}
      />

      <div className="relative z-10 flex flex-col items-center justify-center py-8 px-4 gap-4">
        {/* Icon with float animation on hover */}
        <motion.div
          animate={{
            y: isHovered ? [0, -6, 0] : 0,
            rotateY: isHovered ? [0, 180, 360] : 0,
          }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="w-16 h-16 flex items-center justify-center"
        >
          <img
            src={skill.imgPath}
            alt={skill.name}
            className="w-full h-full object-contain"
            loading="lazy"
          />
        </motion.div>

        {/* Name */}
        <p className="text-sm font-bold text-white/50 group-hover:text-white transition-colors duration-300 text-center">
          {skill.name}
        </p>

        {/* Proficiency bar — revealed on hover */}
        <motion.div
          initial={{ width: 0, opacity: 0 }}
          animate={{
            width: isHovered ? "60%" : 0,
            opacity: isHovered ? 1 : 0,
          }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="h-[2px] rounded-full"
          style={{ backgroundColor: skill.color }}
        />
      </div>
    </motion.div>
  );
}

const Skills = () => {
  return (
    <div id="skills" className="flex-center section-padding">
      <div className="w-full h-full mt-3 md:px-10 px-5">
        <TitleHeader
          title="Key Skills"
          sub="🤝 What I Bring to the Table"
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid xl:grid-cols-5 md:grid-cols-3 grid-cols-2 gap-5 mt-16"
        >
          {skills.map((skill, index) => (
            <SkillCard key={index} skill={skill} />
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default Skills;
