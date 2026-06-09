"use client";

import { motion } from "framer-motion";
import { PhoneCall, Map, PlaneTakeoff, GlassWater, HeartHandshake } from "lucide-react";

const steps = [
  {
    icon: PhoneCall,
    title: "Discovery Consultation",
    desc: "A private consultation to understand your desires, preferences, and vision for the perfect escape."
  },
  {
    icon: Map,
    title: "Bespoke Itinerary Design",
    desc: "Our travel architects craft a meticulous, personalized itinerary featuring exclusive access and hidden gems."
  },
  {
    icon: PlaneTakeoff,
    title: "White-Glove Booking",
    desc: "We handle all reservations—from private aviation to ultra-luxury villas—ensuring a seamless experience."
  },
  {
    icon: GlassWater,
    title: "The Luxury Experience",
    desc: "Embark on your journey with absolute peace of mind. Every detail is preemptively managed."
  },
  {
    icon: HeartHandshake,
    title: "Post-Trip Reflection",
    desc: "We welcome you home and gather feedback to ensure your next journey is even more extraordinary."
  }
];

export default function Timeline() {
  return (
    <section className="py-32 bg-[#0a0a0a] relative" id="experiences">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-24">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-accent-cyan tracking-[0.3em] uppercase text-sm font-semibold mb-4"
          >
            The Process
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-serif text-white"
          >
            How We Craft Your Journey
          </motion.h3>
        </div>

        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-[28px] md:left-1/2 top-0 bottom-0 w-[1px] bg-white/10 md:-translate-x-1/2" />

          {steps.map((step, index) => {
            const isEven = index % 2 === 0;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
                className={`relative flex items-center mb-16 last:mb-0 ${
                  isEven ? "md:flex-row-reverse" : "md:flex-row"
                } flex-row`}
              >
                
                {/* Content */}
                <div className={`ml-20 md:ml-0 w-full md:w-1/2 ${
                  isEven ? "md:pl-16 text-left" : "md:pr-16 md:text-right"
                }`}>
                  <h4 className="text-xl font-serif text-white mb-3">{step.title}</h4>
                  <p className="text-white/60 text-sm leading-relaxed">{step.desc}</p>
                </div>

                {/* Icon Marker */}
                <div className="absolute left-0 md:left-1/2 w-14 h-14 rounded-full bg-[#050505] border border-accent-cyan/30 flex items-center justify-center md:-translate-x-1/2 shadow-[0_0_20px_rgba(6,182,212,0.15)] z-10">
                  <step.icon className="w-5 h-5 text-accent-cyan" />
                </div>

              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
