"use client";

import { motion } from "framer-motion";
import { Star, BadgeCheck } from "lucide-react";

const testimonials = [
  {
    name: "Alexander R.",
    role: "CEO, Tech Ventures",
    content: "The level of exclusivity and attention to detail was unprecedented. Aura secured us a private viewing at the Louvre that I didn't even know was possible. Truly a $50k experience for a fraction of the stress.",
    initial: "A"
  },
  {
    name: "Eleanor & James",
    role: "Honeymooners",
    content: "From the moment our private jet landed in the Maldives to the final dinner on a secluded sandbank, every second was orchestrated to perfection. They don't just book trips; they craft memories.",
    initial: "E"
  },
  {
    name: "Sophia Chen",
    role: "Fashion Director",
    content: "As someone who travels for a living, I thought I had seen it all. Aura's itinerary for my Amalfi Coast escape proved me wrong. The hidden vineyard tours and VIP access were simply immaculate.",
    initial: "S"
  }
];

export default function Testimonials() {
  return (
    <section className="py-32 bg-[#111111] relative overflow-hidden" id="testimonials">
      {/* Background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-[400px] bg-accent-purple/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-accent-cyan tracking-[0.3em] uppercase text-sm font-semibold mb-4"
          >
            Client Stories
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-serif text-white"
          >
            Words from the Discerning Few
          </motion.h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2, duration: 0.8 }}
              className="glass p-8 md:p-10 flex flex-col justify-between"
            >
              <div>
                <div className="flex gap-1 mb-6 text-accent-cyan">
                  {[1, 2, 3, 4, 5].map(star => <Star key={star} className="w-4 h-4 fill-current" />)}
                </div>
                <p className="text-white/70 italic leading-relaxed text-sm md:text-base mb-8">
                  &quot;{t.content}&quot;
                </p>
              </div>
              
              <div className="flex items-center gap-4 mt-auto">
                <div className="w-12 h-12 rounded-full bg-[#1a1a1a] border border-white/10 flex items-center justify-center text-accent-cyan font-serif text-xl">
                  {t.initial}
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <h5 className="text-white font-medium text-sm">{t.name}</h5>
                    <BadgeCheck className="w-3.5 h-3.5 text-accent-cyan" />
                  </div>
                  <p className="text-white/40 text-xs mt-0.5 uppercase tracking-wider">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
