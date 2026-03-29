"use client";

import { motion } from "framer-motion";

export function AnimatedBackground() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-background via-background to-background" />
      
      {/* Animated Blobs */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-96 h-96 bg-lavender/30 dark:bg-lavender/10 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-3xl opacity-70 animate-blob"
      />
      <motion.div
        className="absolute top-1/3 right-1/4 w-96 h-96 bg-baby-blue/30 dark:bg-baby-blue/10 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-3xl opacity-70 animate-blob"
        style={{ animationDelay: "2s" }}
      />
      <motion.div
        className="absolute -bottom-32 left-1/2 w-96 h-96 bg-peach/30 dark:bg-peach/10 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-3xl opacity-70 animate-blob"
        style={{ animationDelay: "4s" }}
      />
    </div>
  );
}
