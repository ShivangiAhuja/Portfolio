"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Github, Maximize2, X } from "lucide-react";

type Project = {
  id: string;
  title: string;
  description: string;
  fullDetails: string;
  tags: string[];
  github?: string;
  demo?: string;
  imageColor: string;
};

const projects: Project[] = [
  {
    id: "student-buddy",
    title: "Student Buddy",
    description: "An AI Coding Mentor Chrome Extension leveraging LLM APIs to aid developers directly in the browser.",
    fullDetails: "Student Buddy is designed to seamlessly integrate into a developer's workflow. It acts as an intelligent pair programmer right inside Chrome, helping to explain code, suggest optimizations, and troubleshoot bugs using powerful LLM APIs.",
    tags: ["Chrome Extension", "React", "LLM APIs", "Node.js"],
    imageColor: "from-blue-400 to-indigo-500",
    github: "https://github.com",
    demo: "https://demo.com",
  },
  {
    id: "nlp-fin",
    title: "Financial Information Extraction System",
    description: "NLP pipeline using Transformers to extract critical data points from dense financial documents.",
    fullDetails: "Built using state-of-the-art transformer models (like BERT/RoBERTa) to automatically parse heavy financial PDFs, SEC filings, and reports. It significantly reduces manual review time by extracting high-value data points like revenue, EBITDA, and forward-looking statements.",
    tags: ["Python", "NLP", "Transformers", "FastAPI"],
    imageColor: "from-emerald-400 to-teal-500",
    github: "https://github.com",
  },
  {
    id: "cinematch",
    title: "CineMatch",
    description: "A React-based web app that provides highly personalized movie recommendations.",
    fullDetails: "CineMatch utilizes TMDB API and lightweight collaborative filtering techniques on the frontend to curate movie lists based on user preferences. Features a sleek, responsive UI with complex state management for a seamless browsing experience.",
    tags: ["React.js", "Tailwind CSS", "TMDB API", "Framer Motion"],
    imageColor: "from-rose-400 to-orange-500",
    github: "https://github.com",
    demo: "https://demo.com",
  },
];

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section id="projects" className="py-24 px-6 min-h-screen relative">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold font-mono text-gradient inline-block mb-4">
            Featured Projects
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            A selection of my recent work focusing on AI integration, backend scale, and slick frontends.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -10 }}
              className="glass-card rounded-3xl overflow-hidden group flex flex-col h-full bg-white/10 dark:bg-black/20"
            >
              <div
                className={`h-48 w-full bg-gradient-to-br ${project.imageColor} relative overflow-hidden`}
              >
                {/* Abstract graphic representing the project */}
                <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] mix-blend-overlay"></div>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setSelectedProject(project)}
                  className="absolute top-4 right-4 p-2 bg-white/20 backdrop-blur-md rounded-full text-white opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <Maximize2 className="w-5 h-5" />
                </motion.button>
              </div>

              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-2xl font-bold mb-2 text-foreground">{project.title}</h3>
                <p className="text-foreground/70 text-sm mb-6 flex-grow">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 text-xs font-medium rounded-full bg-foreground/5 border border-foreground/10"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-4 mt-auto border-t border-foreground/10 pt-4">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm font-medium hover:text-baby-blue transition-colors"
                    >
                      <Github className="w-4 h-4" /> Code
                    </a>
                  )}
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm font-medium hover:text-baby-blue transition-colors ml-auto"
                    >
                      <ExternalLink className="w-4 h-4" /> Live Demo
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Expandable Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-card w-full max-w-2xl bg-white/80 dark:bg-zinc-900/80 rounded-3xl overflow-hidden shadow-2xl border border-white/20"
            >
              <div className={`h-32 w-full bg-gradient-to-br ${selectedProject.imageColor} relative`}>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 p-2 bg-black/20 hover:bg-black/40 text-white rounded-full backdrop-blur-md transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-8">
                <h3 className="text-3xl font-bold mb-4">{selectedProject.title}</h3>
                <div className="flex flex-wrap gap-2 mb-6">
                  {selectedProject.tags.map((tag) => (
                    <span key={tag} className="px-3 py-1 text-xs font-medium rounded-full bg-foreground/10">
                      {tag}
                    </span>
                  ))}
                </div>
                <p className="text-foreground/80 leading-relaxed mb-8">
                  {selectedProject.fullDetails}
                </p>
                <div className="flex gap-4">
                  {selectedProject.demo && (
                    <a
                      href={selectedProject.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-6 py-2 bg-foreground text-background rounded-full font-medium flex items-center gap-2 hover:opacity-90 transition-opacity"
                    >
                      <ExternalLink className="w-4 h-4" /> View Live
                    </a>
                  )}
                  {selectedProject.github && (
                    <a
                      href={selectedProject.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-6 py-2 glass rounded-full font-medium flex items-center gap-2 border border-foreground/20 hover:bg-foreground/5 transition-colors"
                    >
                      <Github className="w-4 h-4" /> View Source
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
