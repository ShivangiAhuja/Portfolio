"use client";

import { motion } from "framer-motion";
import { Send, Github, Linkedin, Mail } from "lucide-react";

export function Contact() {
  return (
    <section id="contact" className="py-24 px-6 relative min-h-screen flex items-center">
      <div className="max-w-4xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="glass-card rounded-[2.5rem] p-8 md:p-12 border-white/20 overflow-hidden relative"
        >
          {/* Decorative background blur inside card */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-baby-blue/20 rounded-full mix-blend-multiply filter blur-3xl opacity-50 -translate-y-1/2 translate-x-1/3"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-lavender/20 rounded-full mix-blend-multiply filter blur-3xl opacity-50 translate-y-1/3 -translate-x-1/3"></div>

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            
            <div className="space-y-8">
              <div>
                <h2 className="text-4xl md:text-5xl font-bold font-mono text-gradient mb-4">
                  Let&apos;s Connect
                </h2>
                <p className="text-lg text-foreground/70">
                  Got a project in mind, an opportunity, or just want to chat about AI and latest tech? I&apos;d love to hear from you.
                </p>
              </div>

              <div className="space-y-4">
                <a href="mailto:contact@shivangiahuja.com" className="group flex items-center gap-4 p-4 glass rounded-2xl hover:bg-white/30 transition-colors">
                  <div className="p-3 bg-foreground/5 rounded-xl group-hover:bg-foreground/10 transition-colors">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-sm text-foreground/50 font-medium">Email Me</span>
                    <span className="block font-semibold">contact@shivangiahuja.com</span>
                  </div>
                </a>

                <div className="flex gap-4">
                  <a href="https://github.com/shivangiahuja" target="_blank" rel="noopener noreferrer" className="flex-1 group flex items-center justify-center gap-2 p-4 glass rounded-2xl hover:bg-white/30 transition-colors text-foreground">
                    <Github className="w-5 h-5" />
                    <span className="font-semibold">GitHub</span>
                  </a>
                  <a href="https://linkedin.com/in/shivangiahuja" target="_blank" rel="noopener noreferrer" className="flex-1 group flex items-center justify-center gap-2 p-4 glass rounded-2xl hover:bg-white/30 transition-colors text-foreground text-blue-600 dark:text-blue-400">
                    <Linkedin className="w-5 h-5" />
                    <span className="font-semibold">LinkedIn</span>
                  </a>
                </div>
              </div>
            </div>

            <div>
              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <div className="space-y-1">
                  <label htmlFor="name" className="text-sm font-medium ml-2 opacity-70">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    placeholder="John Doe"
                    className="w-full p-4 rounded-2xl glass bg-white/40 dark:bg-black/20 border-white/20 focus:outline-none focus:ring-2 focus:ring-baby-blue/50 transition-all font-sans"
                  />
                </div>
                <div className="space-y-1">
                  <label htmlFor="email" className="text-sm font-medium ml-2 opacity-70">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    placeholder="john@example.com"
                    className="w-full p-4 rounded-2xl glass bg-white/40 dark:bg-black/20 border-white/20 focus:outline-none focus:ring-2 focus:ring-baby-blue/50 transition-all font-sans"
                  />
                </div>
                <div className="space-y-1">
                  <label htmlFor="message" className="text-sm font-medium ml-2 opacity-70">Message</label>
                  <textarea
                    id="message"
                    rows={4}
                    placeholder="Hello Shivangi..."
                    className="w-full p-4 rounded-2xl glass bg-white/40 dark:bg-black/20 border-white/20 focus:outline-none focus:ring-2 focus:ring-baby-blue/50 transition-all font-sans resize-none"
                  ></textarea>
                </div>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full py-4 bg-foreground text-background font-bold rounded-2xl flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
                >
                  <span>Send Message</span>
                  <Send className="w-4 h-4" />
                </motion.button>
              </form>
            </div>
            
          </div>
        </motion.div>
      </div>

      {/* Footer text */}
      <div className="absolute bottom-6 left-0 right-0 text-center text-sm text-foreground/40 font-medium">
        © {new Date().getFullYear()} Shivangi Ahuja. Designed with Code & Creativity.
      </div>
    </section>
  );
}
