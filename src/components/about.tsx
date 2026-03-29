"use client";

import { motion } from "framer-motion";
import { Code2, Brain, Database } from "lucide-react";

export function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const strengths = [
    {
      title: "AI/ML Integration",
      description: "Infusing intelligence into apps using NLP, Transformers, and LLMs.",
      icon: Brain,
      color: "text-lavender",
    },
    {
      title: "Full-Stack Development",
      description: "Building seamless digital experiences from intuitive UIs to robust APIs.",
      icon: Code2,
      color: "text-baby-blue",
    },
    {
      title: "Data Structures & Algorithms",
      description: "Solving complex problems with optimized, scalable approaches. (250+ LeetCode)",
      icon: Database,
      color: "text-peach",
    },
  ];

  return (
    <section id="about" className="py-24 px-6 min-h-screen flex items-center relative">
      <div className="max-w-6xl mx-auto w-full">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center"
        >
          {/* Story Side */}
          <motion.div variants={itemVariants} className="space-y-6">
            <h2 className="text-4xl md:text-5xl font-bold font-mono text-gradient inline-block">
              My Journey
            </h2>
            <div className="space-y-4 text-lg text-foreground/80 leading-relaxed bg-white/5 dark:bg-black/5 p-6 rounded-3xl border border-white/10 glass-card">
              <p>
                My curiosity in technology began when I realized code is the closest thing we have to magic. 
                Today, as a Computer Science undergraduate, I focus on the intersection of <span className="font-semibold text-foreground">Artificial Intelligence</span> and <span className="font-semibold text-foreground">Web Development</span>.
              </p>
              <p>
                Whether it&apos;s crafting a specialized AI coding mentor or engineering scalable backend services, I build products that are not just functional, but beautifully designed and highly interactive.
              </p>
              <p>
                Innovation drives me. I thrive in hackathons—securing an impressive rank at the Smart India Hackathon—and continuously hone my problem-solving skills through algorithmic challenges.
              </p>
            </div>
          </motion.div>

          {/* Strengths Side */}
          <motion.div variants={containerVariants} className="space-y-6">
            <h3 className="text-2xl font-semibold mb-8 text-center lg:text-left">Core Strengths</h3>
            {strengths.map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={i}
                  variants={itemVariants}
                  whileHover={{ scale: 1.02, x: 10 }}
                  className="flex items-start gap-4 p-5 rounded-2xl glass hover:bg-white/30 dark:hover:bg-white/10 transition-all cursor-none"
                >
                  <div className="p-3 bg-foreground/5 rounded-xl">
                    <Icon className={`w-6 h-6 ${item.color}`} />
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold mb-1">{item.title}</h4>
                    <p className="text-foreground/70 text-sm">{item.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
