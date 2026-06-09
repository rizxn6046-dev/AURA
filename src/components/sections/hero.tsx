"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ChevronDown, Shield, Star, Clock } from "lucide-react";

const cards = [
  {
    title: "The Maldives",
    img: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?q=80&w=1887&auto=format&fit=crop",
    delay: 0.8,
    y: 0,
    className: "hidden lg:block absolute top-1/4 right-[15%] w-64 h-80 rounded-2xl overflow-hidden glass",
  },
  {
    title: "Swiss Alps",
    img: "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?q=80&w=2070&auto=format&fit=crop",
    delay: 1.0,
    y: 40,
    className: "hidden xl:block absolute top-[55%] right-[5%] w-56 h-72 rounded-2xl overflow-hidden glass",
  }
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <Image 
          src="https://images.unsplash.com/photo-1499856871958-5b9627545d1a?q=80&w=2020&auto=format&fit=crop"
          alt="Luxury Destination"
          fill
          className="object-cover opacity-40 scale-105"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#050505]/80 via-[#050505]/60 to-[#050505]" />
      </div>

      {/* Floating Cards */}
      {cards.map((card, i) => (
        <motion.div
          key={card.title}
          initial={{ opacity: 0, y: card.y + 50 }}
          animate={{ opacity: 1, y: card.y }}
          transition={{ duration: 1, delay: card.delay, ease: "easeOut" }}
          className={card.className}
        >
          <Image src={card.img} alt={card.title} fill className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
          <div className="absolute bottom-6 left-6">
            <h3 className="font-serif text-xl text-white">{card.title}</h3>
            <p className="text-accent-cyan text-sm tracking-wider uppercase mt-1">Exclusive</p>
          </div>
        </motion.div>
      ))}

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full mt-24 text-center lg:text-left">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h2 className="text-accent-cyan tracking-[0.3em] uppercase text-sm font-semibold mb-6">
            Bespoke Journeys
          </h2>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif text-white leading-[1.1] mb-8 max-w-4xl mx-auto lg:mx-0">
            Discover The World&apos;s <br />
            <span className="text-gradient-accent">Best Kept Secrets.</span>
          </h1>
          <p className="text-white/70 text-lg md:text-xl max-w-2xl mx-auto lg:mx-0 mb-10 leading-relaxed">
            Curated travel experiences for the discerning few. From private islands to hidden mountain retreats, we craft journeys that transcend the ordinary.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
            <button className="w-full sm:w-auto bg-accent-purple text-white px-8 py-4 rounded-none text-sm font-semibold tracking-widest uppercase hover:bg-accent-cyan transition-colors">
              Plan My Journey
            </button>
            <button className="w-full sm:w-auto glass text-white border border-white/20 px-8 py-4 rounded-none text-sm font-semibold tracking-widest uppercase hover:bg-white/10 transition-colors">
              Book Free Consultation
            </button>
          </div>

          {/* Trust Indicators below CTA */}
          <div className="mt-8 flex flex-wrap items-center gap-6 justify-center lg:justify-start text-sm text-white/50">
            <div className="flex items-center gap-2">
              <Star className="w-4 h-4 text-accent-cyan" />
              <span>5.0/5 from 200+ Reviews</span>
            </div>
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-accent-cyan" />
              <span>ATOL Protected</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-accent-cyan" />
              <span>24/7 Global Concierge</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40"
      >
        <span className="text-xs tracking-[0.2em] uppercase font-medium">Scroll to explore</span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="w-5 h-5 text-accent-cyan" />
        </motion.div>
      </motion.div>
    </section>
  );
}
