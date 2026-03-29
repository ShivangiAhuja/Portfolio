"use client";

import { motion } from "framer-motion";

const skillCategories = [
  {
    title: "AI / ML",
    skills: ["Python", "TensorFlow", "PyTorch", "NLP", "Transformers", "LLM APIs"],
    color: "from-lavender/40 to-lavender/10",
    border: "border-lavender/30",
  },
  {
    title: "Backend",
    skills: ["Node.js", "Express", "FastAPI", "MongoDB", "PostgreSQL", "REST APIs"],
    color: "from-baby-blue/40 to-baby-blue/10",
    border: "border-baby-blue/30",
  },
  {
    title: "Frontend",
    skills: ["React.js", "Next.js", "Tailwind CSS", "Framer Motion", "TypeScript", "HTML/CSS"],
    color: "from-peach/40 to-peach/10",
    border: "border-peach/30",
  },
  {
    title: "Tools & Others",
    skills: ["Git", "Docker", "AWS", "Figma", "C++", "DSA"],
    color: "from-mint/40 to-mint/10",
    border: "border-mint/30",
  },
];

export function Skills() {
  return (
    <section id="skills" className="py-24 px-6 min-h-screen relative flex items-center">
      <div className="max-w-6xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold font-mono text-gradient inline-block mb-4">
            Technical Arsenal
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Tools and technologies I use to turn ideas into reality.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className={`p-8 rounded-3xl glass-card border bg-gradient-to-br ${category.color} ${category.border} relative overflow-hidden group`}
            >
              <div className="absolute top-0 right-0 p-8 opacity-10 blur-xl group-hover:opacity-20 transition-opacity duration-500">
                <div className="w-32 h-32 rounded-full bg-white text-white mix-blend-overlay"></div>
              </div>
              
              <h3 className="text-2xl font-bold mb-6 text-foreground relative z-10">
                {category.title}
              </h3>
              
              <div className="flex flex-wrap gap-3 relative z-10">
                {category.skills.map((skill) => (
                  <motion.span
                    key={skill}
                    whileHover={{ scale: 1.05, y: -2 }}
                    className="px-4 py-2 rounded-full glass bg-white/40 dark:bg-black/40 text-sm font-medium border-white/20 hover:border-white/50 transition-colors"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
