"use client";

import { motion } from "framer-motion";
import { Award, Code, Trophy, Star } from "lucide-react";

export function Achievements() {
  const achievements = [
    {
      icon: Code,
      title: "LeetCode Enthusiast",
      description: "Solved 250+ problems consistently, maintaining a contest rating of ~1492. Strong grasp on Data Structures and Algorithms.",
      color: "text-orange-500",
      bg: "bg-orange-500/10",
    },
    {
      icon: Trophy,
      title: "Smart India Hackathon",
      description: "Secured a rank of 43 out of 600+ participating teams, demonstrating strong problem-solving and team leadership skills under pressure.",
      color: "text-yellow-500",
      bg: "bg-yellow-500/10",
    },
    {
      icon: Star,
      title: "Google GenAI Certification",
      description: "Certified in Generative AI by Google, showcasing up-to-date knowledge in modern AI architectures and prompt engineering.",
      color: "text-blue-500",
      bg: "bg-blue-500/10",
    },
    {
      icon: Award,
      title: "Industry Certifications",
      description: "Completed comprehensive certifications from Deloitte and the DSA Supreme program, bridging the gap between academia and industry expectations.",
      color: "text-emerald-500",
      bg: "bg-emerald-500/10",
    },
  ];

  return (
    <section id="achievements" className="py-24 px-6 relative">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold font-mono text-gradient inline-block mb-4">
            Milestones & Recognition
          </h2>
        </motion.div>

        <div className="relative">
          {/* Vertical Timeline Line */}
          <div className="absolute left-4 md:left-1/2 top-4 bottom-4 w-0.5 bg-gradient-to-b from-baby-blue via-lavender to-peach opacity-30 transform md:-translate-x-1/2"></div>
          
          <div className="space-y-12">
            {achievements.map((item, index) => {
              const Icon = item.icon;
              const isEven = index % 2 === 0;
              
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, type: "spring", bounce: 0.4 }}
                  className={`relative flex items-center justify-between md:justify-normal ${
                    isEven ? "md:flex-row-reverse" : "md:flex-row"
                  }`}
                >
                  {/* Timeline Dot */}
                  <div className="absolute left-4 md:left-1/2 w-8 h-8 rounded-full border-4 border-background bg-foreground shadow-lg transform -translate-x-1/2 flex items-center justify-center z-10">
                    <div className="w-2 h-2 rounded-full bg-background"></div>
                  </div>

                  {/* Content Card */}
                  <div className="w-full md:w-[45%] pl-12 md:pl-0">
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      className="glass-card p-6 md:p-8 rounded-3xl relative overflow-hidden group"
                    >
                      <div className={`absolute -right-4 -top-4 w-24 h-24 rounded-full ${item.bg} opacity-50 group-hover:scale-150 transition-transform duration-500 ease-out`}></div>
                      
                      <div className={`w-12 h-12 rounded-2xl ${item.bg} flex items-center justify-center mb-6 relative z-10`}>
                        <Icon className={`w-6 h-6 ${item.color}`} />
                      </div>
                      
                      <h3 className="text-2xl font-bold mb-3 relative z-10">{item.title}</h3>
                      <p className="text-foreground/70 leading-relaxed relative z-10">
                        {item.description}
                      </p>
                    </motion.div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
