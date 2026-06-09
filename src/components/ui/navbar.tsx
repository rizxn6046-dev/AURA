"use client";

import { useState, useEffect } from "react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { Phone, Menu } from "lucide-react";
import Link from "next/link";

export default function Navbar() {
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 50);
  });

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "py-4 bg-[#050505]/90 backdrop-blur-md border-b border-white/5" : "py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl font-bold tracking-widest uppercase font-serif text-white">
              Aura
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan" />
          </Link>

          {/* Desktop Links */}
          <nav className="hidden md:flex items-center gap-8">
            {["Destinations", "Experiences", "About", "Journal"].map((item) => (
              <Link
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-sm tracking-widest uppercase text-white/80 hover:text-accent-cyan transition-colors"
              >
                {item}
              </Link>
            ))}
          </nav>

          {/* Contact & CTA */}
          <div className="hidden lg:flex items-center gap-6">
            <a
              href="tel:+18005550199"
              className="flex items-center gap-2 text-sm text-white/90 hover:text-white transition-colors"
            >
              <Phone className="w-4 h-4 text-accent-cyan" />
              <span className="tracking-widest">+1 (800) 555-0199</span>
            </a>
            <button className="bg-white/10 hover:bg-accent-purple hover:text-white text-white px-6 py-2.5 rounded-full text-sm font-medium tracking-widest uppercase transition-all duration-300 border border-white/20 hover:border-accent-purple">
              Plan My Journey
            </button>
          </div>

          {/* Mobile Menu */}
          <button className="md:hidden p-2 text-white/80 hover:text-white">
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>
    </motion.header>
  );
}
