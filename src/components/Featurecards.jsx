import { motion } from "framer-motion";

const features = [
  {
    imgPath: "/images/seo.png",
    title: "Quality Focus",
    desc: "Delivering high-quality results while maintaining attention to every detail.",
    accent: "from-blue-500 to-cyan-400",
  },
  {
    imgPath: "/images/chat.png",
    title: "Reliable Communication",
    desc: "Keeping you updated at every step to ensure transparency and clarity.",
    accent: "from-violet-500 to-purple-400",
  },
  {
    imgPath: "/images/time.png",
    title: "On-Time Delivery",
    desc: "Making sure projects are completed on schedule, with quality.",
    accent: "from-amber-500 to-orange-400",
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.6, ease: [0.25, 0.1, 0.25, 1] },
  }),
};

const Featurecards = () => {
  return (
    <div className="w-full padding-x-lg py-10">
      <div className="mx-auto grid-3-cols">
        {features.map((e, i) => (
          <motion.div
            key={i}
            custom={i}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={cardVariants}
            whileHover={{ y: -10, transition: { duration: 0.3 } }}
            className="group relative rounded-2xl overflow-hidden cursor-pointer"
            style={{ border: "1px solid rgba(255,255,255,0.06)", background: "rgba(14,14,16,0.8)" }}
          >
            {/* Gradient border glow on hover */}
            <div
              className={`absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br ${e.accent}`}
              style={{ padding: "1px", WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)", WebkitMaskComposite: "xor", maskComposite: "exclude" }}
            />

            {/* Hover glow backdrop */}
            <div
              className={`absolute -inset-1 rounded-2xl opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-700 bg-gradient-to-br ${e.accent}`}
            />

            <div className="relative z-10 p-8 flex flex-col gap-4">
              {/* Icon */}
              <motion.div
                whileHover={{ rotate: [0, -10, 10, 0], scale: 1.1 }}
                transition={{ duration: 0.5 }}
                className="size-14 flex justify-center items-center rounded-2xl bg-white/5 group-hover:bg-white/10 transition-colors duration-300"
              >
                <img src={e.imgPath} alt={e.title} className="size-8" />
              </motion.div>

              {/* Title */}
              <h3 className="text-white text-xl font-bold mt-1 group-hover:text-white transition-colors">
                {e.title}
              </h3>

              {/* Description — slides up on hover */}
              <motion.p
                className="text-white/40 text-base leading-relaxed group-hover:text-white/70 transition-colors duration-300"
              >
                {e.desc}
              </motion.p>

              {/* Hover reveal arrow */}
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                whileHover={{ opacity: 1 }}
                className="flex items-center gap-2 text-sm font-semibold opacity-0 group-hover:opacity-100 transition-all duration-300 mt-1"
              >
                <span className={`bg-gradient-to-r ${e.accent} bg-clip-text text-transparent`}>
                  Learn more
                </span>
                <motion.span
                  className={`bg-gradient-to-r ${e.accent} bg-clip-text text-transparent`}
                  animate={{ x: [0, 4, 0] }}
                  transition={{ repeat: Infinity, duration: 1.5 }}
                >
                  →
                </motion.span>
              </motion.div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Featurecards;
