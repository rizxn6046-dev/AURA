"use client";

import { motion } from "framer-motion";
import { ShieldCheck, CalendarX2, HeadphonesIcon, BadgeCheck } from "lucide-react";

const publications = [
  "Vogue", "Forbes", "Condé Nast Traveler", "The New York Times", "Robb Report"
];

const guarantees = [
  {
    icon: ShieldCheck,
    title: "Best Price Guarantee",
    desc: "We match any verified quote for identical itineraries."
  },
  {
    icon: CalendarX2,
    title: "Flexible Cancellation",
    desc: "Change of plans? We offer fee-free adjustments."
  },
  {
    icon: HeadphonesIcon,
    title: "24/7 Dedicated Concierge",
    desc: "Your personal travel director available around the clock."
  }
];

export default function TrustBar() {
  return (
    <section className="py-24 relative z-10 bg-[#050505] border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* As Featured In */}
        <div className="mb-24 text-center">
          <p className="text-xs tracking-[0.3em] uppercase text-white/40 mb-8">Recognized globally by</p>
          <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-50 grayscale">
            {publications.map((pub, i) => (
              <span key={i} className="text-xl md:text-2xl font-serif font-bold text-white tracking-wide">
                {pub}
              </span>
            ))}
          </div>
        </div>

        {/* Guarantees */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {guarantees.map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="glass p-8 text-center flex flex-col items-center border border-white/5 hover:border-accent-cyan/30 transition-colors group"
            >
              <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-6 group-hover:bg-accent-cyan/10 transition-colors">
                <item.icon className="w-8 h-8 text-accent-cyan" />
              </div>
              <h4 className="font-serif text-xl text-white mb-3">{item.title}</h4>
              <p className="text-white/50 text-sm leading-relaxed">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Client Satisfaction */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-16 text-center flex items-center justify-center gap-3 text-white/70"
        >
          <BadgeCheck className="w-5 h-5 text-accent-cyan" />
          <span className="text-sm font-medium tracking-wide">99.8% Client Satisfaction Rate (2025/2026)</span>
        </motion.div>

      </div>
    </section>
  );
}
