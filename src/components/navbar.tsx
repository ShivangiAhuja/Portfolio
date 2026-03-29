"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ThemeToggle } from "./theme-toggle";

export function Navbar() {
  const { scrollY } = useScroll();
  const height = useTransform(scrollY, [0, 100], [80, 60]);
  const padding = useTransform(scrollY, [0, 100], ["1.5rem", "0.75rem"]);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Projects", href: "#projects" },
    { name: "Skills", href: "#skills" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <motion.header
      style={{ height, paddingTop: padding, paddingBottom: padding }}
      className="fixed top-0 left-0 right-0 z-40 glass border-b border-white/20 dark:border-white/10 transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">
        <Link href="/" className="font-bold text-xl md:text-2xl text-gradient relative z-10">
          SA.
        </Link>
        
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-medium hover:text-baby-blue transition-colors duration-200"
            >
              {link.name}
            </Link>
          ))}
          <ThemeToggle />
        </nav>

        {/* Mobile Nav Toggle Here - simple for now */}
        <div className="md:hidden flex items-center">
          <ThemeToggle />
        </div>
      </div>
    </motion.header>
  );
}
