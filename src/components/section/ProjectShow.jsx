import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const projects = [
  {
    title: "FLUX",
    desc: "A site built using React, Framer Motion, API handling, and AI bot for Shopping.",
    link: "https://flux-drab.vercel.app/",
    tags: ["Next", "Framer Motion", "Imaginary", "Tailwind CSS"],
    emoji: "",
    accent: "from-blue-500 to-cyan-400",
  },
  {
    title: "Meal Mind",
    desc: "A website design to log daily calories and tell the recipes for a healthy life style.",
    link: "https://meal-mind-chi.vercel.app/",
    tags: ["JavaScript", "API", "tailwind CSS", 'Next', 'Framer Motion '],
    emoji: "",
    accent: "from-amber-500 to-orange-400",
  },
  {
    title: "Job Portal",
    desc: "A job portal website design to connect job seekers with job providers.",
    link: "https://job-portal-five-henna.vercel.app/",
    tags: ["React", "Node.js", "MongoDB"],
    emoji: "",
    accent: "from-violet-500 to-purple-400",
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] },
  },
};

function ProjectCard({ project }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.a
      href={project.link}
      target="_blank"
      rel="noopener noreferrer"
      variants={cardVariants}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      whileHover={{ y: -6 }}
      className="group relative block rounded-2xl overflow-hidden cursor-pointer"
      style={{
        border: "1px solid rgba(255,255,255,0.06)",
        background: "rgba(14,14,16,0.85)",
      }}
    >
      {/* Top gradient accent on hover */}
      <motion.div
        className={`absolute top-0 left-0 right-0 h-[2px] z-20 bg-gradient-to-r ${project.accent}`}
        initial={{ scaleX: 0 }}
        animate={{ scaleX: isHovered ? 1 : 0 }}
        transition={{ duration: 0.4 }}
      />

      {/* Background glow */}
      <motion.div
        className={`absolute -inset-2 rounded-2xl blur-2xl bg-gradient-to-br ${project.accent}`}
        animate={{ opacity: isHovered ? 0.08 : 0 }}
        transition={{ duration: 0.5 }}
      />

      <div className="relative z-10 p-6">
        {/* Top row: emoji + title + arrow */}
        <div className="flex items-center gap-3 mb-3">
          <span className="text-2xl">{project.emoji}</span>
          <h2 className="text-xl font-bold text-white flex-1">{project.title}</h2>

          {/* External link arrow */}
          <motion.div
            animate={{ x: isHovered ? 0 : -4, opacity: isHovered ? 1 : 0.4 }}
            transition={{ duration: 0.3 }}
            className="w-8 h-8 rounded-full bg-white/5 group-hover:bg-white/10 flex items-center justify-center transition-colors"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-white/60 group-hover:text-white transition-colors">
              <path d="M7 17L17 7" />
              <path d="M7 7h10v10" />
            </svg>
          </motion.div>
        </div>

        {/* Link URL preview */}
        <p className="text-xs text-white/25 group-hover:text-white/40 transition-colors mb-3 truncate font-mono">
          {project.link.replace("https://", "")}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-2">
          {project.tags.map((tag, idx) => (
            <motion.span
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.04 }}
              className="text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full bg-white/5 text-white/35 group-hover:bg-blue-500/10 group-hover:text-blue-400 transition-colors duration-300"
            >
              {tag}
            </motion.span>
          ))}
        </div>

        {/* Description — hover reveal */}
        <AnimatePresence>
          {isHovered && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
              className="overflow-hidden"
            >
              <p className="text-sm text-white/45 leading-relaxed pt-2 border-t border-white/5">
                {project.desc}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.a>
  );
}

const ProjectShow = () => {
  return (
    <div id="work" className="app-showcase">
      <div className="w-full">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex-center p-4 text-5xl mb-8 font-bold"
        >
          Projects
        </motion.h1>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5"
        >
          {projects.map((project, index) => (
            <ProjectCard key={index} project={project} />
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default ProjectShow;
