"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Clock, MapPin, Compass } from "lucide-react";

const destinations = [
  {
    title: "Amalfi Coast, Italy",
    category: "Coastal Retreat",
    img: "https://images.unsplash.com/photo-1533676802871-eca1ae998cd5?q=80&w=1974&auto=format&fit=crop",
    duration: "7 Days",
    highlight: "Private Yacht Charter & Villa Stay"
  },
  {
    title: "Kyoto, Japan",
    category: "Cultural Immersion",
    img: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=2070&auto=format&fit=crop",
    duration: "10 Days",
    highlight: "Exclusive Tea Ceremony with Geisha"
  },
  {
    title: "Santorini, Greece",
    category: "Romantic Escape",
    img: "https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?q=80&w=1968&auto=format&fit=crop",
    duration: "5 Days",
    highlight: "Cliffside Suite & Caldera Sunset"
  }
];

export default function Destinations() {
  return (
    <section className="py-32 bg-[#050505] relative" id="destinations">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-accent-cyan tracking-[0.3em] uppercase text-sm font-semibold mb-4">Curated Escapes</h2>
            <h3 className="text-4xl md:text-5xl font-serif text-white">Signature Destinations</h3>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <button className="text-sm uppercase tracking-widest text-white/70 hover:text-accent-cyan transition-colors border-b border-transparent hover:border-accent-cyan pb-1">
              View All Destinations
            </button>
          </motion.div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {destinations.map((dest, i) => (
            <motion.div
              key={dest.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: i * 0.2, duration: 0.8 }}
              className="group relative h-[500px] w-full rounded-2xl overflow-hidden cursor-pointer"
            >
              <Image 
                src={dest.img}
                alt={dest.title}
                fill
                className="object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              
              {/* Overlay Gradients */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-80" />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500" />

              {/* Content */}
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <p className="text-accent-cyan text-xs uppercase tracking-widest mb-2 font-medium">
                  {dest.category}
                </p>
                <h4 className="text-2xl font-serif text-white mb-4 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  {dest.title}
                </h4>
                
                {/* Reveal on hover */}
                <div className="opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 delay-100 flex flex-col gap-3 border-t border-white/20 pt-4 mt-2">
                  <div className="flex items-center gap-2 text-white/80 text-sm">
                    <Clock className="w-4 h-4 text-accent-cyan" />
                    <span>{dest.duration}</span>
                  </div>
                  <div className="flex items-center gap-2 text-white/80 text-sm">
                    <Compass className="w-4 h-4 text-accent-cyan" />
                    <span>{dest.highlight}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
