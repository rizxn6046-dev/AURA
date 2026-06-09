"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useInView, animate } from "framer-motion";
import { Globe, Users, Star, Award } from "lucide-react";

const stats = [
  { icon: Globe, value: 54, suffix: "+", label: "Countries Covered", desc: "Across all seven continents" },
  { icon: Users, value: 1200, suffix: "+", label: "Journeys Crafted", desc: "Bespoke itineraries delivered" },
  { icon: Star, value: 99, suffix: "%", label: "Satisfaction", desc: "Client retention rate" },
  { icon: Award, value: 15, suffix: "", label: "Industry Awards", desc: "For excellence in luxury travel" }
];

function AnimatedCounter({ from, to, suffix }: { from: number, to: number, suffix: string }) {
  const nodeRef = useRef<HTMLSpanElement>(null);
  const isInView = useInView(nodeRef, { once: true, margin: "-50px" });

  useEffect(() => {
    if (isInView && nodeRef.current) {
      const controls = animate(from, to, {
        duration: 2,
        ease: "easeOut",
        onUpdate(value) {
          if (nodeRef.current) {
            nodeRef.current.textContent = Math.floor(value).toString() + suffix;
          }
        },
      });
      return () => controls.stop();
    }
  }, [from, to, suffix, isInView]);

  return <span ref={nodeRef}>{from}{suffix}</span>;
}

export default function Stats() {
  return (
    <section className="py-24 bg-[#050505] border-y border-white/5 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.8 }}
              className="flex flex-col items-center text-center"
            >
              <div className="mb-4 text-accent-cyan">
                <stat.icon className="w-8 h-8 opacity-80" />
              </div>
              <div className="text-4xl md:text-5xl font-serif text-white mb-2 tracking-tight">
                <AnimatedCounter from={0} to={stat.value} suffix={stat.suffix} />
              </div>
              <h4 className="text-sm font-semibold uppercase tracking-widest text-white/90 mb-1">{stat.label}</h4>
              <p className="text-xs text-white/40">{stat.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
