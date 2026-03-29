"use client";

import { motion, Variants } from "framer-motion";
import { ArrowRight, Github, Linkedin, Mail } from "lucide-react";
import Link from "next/link";

export function Hero() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-6" id="top">
      {/* Central Content */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="text-center z-10 max-w-4xl mx-auto"
      >
        <motion.div variants={itemVariants} className="mb-6 inline-block">
          <span className="glass px-4 py-2 rounded-full text-sm font-medium border border-baby-blue/30 text-sky-600 dark:text-sky-300">
            Available for new opportunities
          </span>
        </motion.div>
        
        <motion.h1
          variants={itemVariants}
          className="text-5xl md:text-7xl font-bold mb-6 font-mono tracking-tight leading-tight"
        >
          Building <span className="text-gradient">Intelligent Systems</span> <br className="hidden md:block" />
          with Code & Creativity
        </motion.h1>
        
        <motion.p
          variants={itemVariants}
          className="text-lg md:text-2xl text-foreground/80 mb-10 max-w-2xl mx-auto"
        >
          Hi, I&apos;m <span className="font-semibold text-foreground">Shivangi Ahuja</span>. 
          An AI/ML Enthusiast and Full-Stack Developer passionate about solving complex problems.
        </motion.p>
        
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link href="#projects">
            <button className="group relative px-8 py-4 bg-foreground text-background font-medium rounded-full overflow-hidden transition-all hover:scale-105 active:scale-95 flex items-center gap-2">
              <span className="relative z-10">View Projects</span>
              <ArrowRight className="w-4 h-4 relative z-10 transition-transform group-hover:translate-x-1" />
              <div className="absolute inset-0 bg-gradient-to-r from-baby-blue via-lavender to-peach opacity-0 group-hover:opacity-20 transition-opacity" />
            </button>
          </Link>
          <Link href="#contact">
            <button className="px-8 py-4 glass rounded-full font-medium transition-all hover:scale-105 hover:bg-white/40 dark:hover:bg-white/20 active:scale-95 flex items-center gap-2 border border-foreground/10">
              <Mail className="w-4 h-4" />
              <span>Contact Me</span>
            </button>
          </Link>
        </motion.div>

        {/* Social Links */}
        <motion.div
          variants={itemVariants}
          className="mt-16 flex items-center justify-center gap-6"
        >
          {[
            { icon: Github, href: "https://github.com/shivangiahuja" },
            { icon: Linkedin, href: "https://linkedin.com/in/shivangiahuja" },
          ].map((social, index) => {
            const Icon = social.icon;
            return (
              <a
                key={index}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 glass rounded-full hover:scale-110 transition-transform hover:text-baby-blue"
              >
                <Icon className="w-5 h-5" />
                <span className="sr-only">Social Link</span>
              </a>
            );
          })}
        </motion.div>
      </motion.div>

      {/* Scroll Down Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs uppercase tracking-widest text-foreground/50">Scroll</span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          className="w-1 h-8 rounded-full bg-gradient-to-b from-baby-blue to-transparent"
        />
      </motion.div>
    </section>
  );
}
