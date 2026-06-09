"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Lock, MessageCircle, ArrowRight, CheckCircle2 } from "lucide-react";

export default function BookingSection() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1500);
  };

  return (
    <section className="py-32 bg-[#050505] relative overflow-hidden" id="book">
      {/* Cinematic Background Image for Form Section */}
      <div className="absolute inset-0 z-0">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-30" 
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1542314831-c6a4d142104d?q=80&w=2070&auto=format&fit=crop')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-[#050505]/90 to-[#050505]/40" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
        
        {/* Left Copy */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="w-full lg:w-1/2"
        >
          <h2 className="text-accent-cyan tracking-[0.3em] uppercase text-sm font-semibold mb-6">Take The First Step</h2>
          <h3 className="text-4xl md:text-6xl font-serif text-white mb-6 leading-[1.1]">
            Begin Your <br />
            <span className="text-gradient-accent">Bespoke Journey.</span>
          </h3>
          <p className="text-white/60 text-lg mb-10 max-w-lg leading-relaxed">
            Our private travel architects are ready to curate an experience that defies expectations. Share your vision, and we will manifest it.
          </p>
          
          <div className="flex items-center gap-4 mb-8">
            <div className="w-1.5 h-1.5 rounded-full bg-accent-cyan animate-pulse" />
            <p className="text-sm font-medium tracking-wide text-white">Only a few consultation slots remaining this month.</p>
          </div>

          <a href="https://wa.me/18005550199" target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 text-sm tracking-widest uppercase text-white hover:text-accent-cyan transition-colors border border-white/20 hover:border-accent-cyan px-6 py-3 rounded-full">
            <MessageCircle className="w-4 h-4" />
            Connect via WhatsApp
          </a>
        </motion.div>

        {/* Right Form Container */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="w-full lg:w-1/2 max-w-lg"
        >
          <div className="glass-accent rounded-2xl p-8 md:p-10 relative overflow-hidden">
            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.form 
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  onSubmit={handleSubmit}
                  className="flex flex-col gap-6"
                >
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs uppercase tracking-wider text-white/50 pl-1">Full Name</label>
                    <input required type="text" className="bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white placeholder-white/20 focus:outline-none focus:border-accent-cyan/50 transition-colors" placeholder="John Doe" />
                  </div>
                  
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs uppercase tracking-wider text-white/50 pl-1">Email Address</label>
                    <input required type="email" className="bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white placeholder-white/20 focus:outline-none focus:border-accent-cyan/50 transition-colors" placeholder="john@example.com" />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs uppercase tracking-wider text-white/50 pl-1">Preferred Destination (Optional)</label>
                    <input type="text" className="bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white placeholder-white/20 focus:outline-none focus:border-accent-cyan/50 transition-colors" placeholder="e.g. Amalfi Coast, Japan" />
                  </div>

                  <button disabled={loading} type="submit" className="mt-4 bg-accent-purple text-white px-8 py-4 rounded-xl text-sm font-semibold tracking-widest uppercase hover:bg-accent-cyan transition-all duration-300 flex items-center justify-center gap-2 group disabled:opacity-70">
                    {loading ? "Processing..." : "Request Consultation"}
                    {!loading && <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />}
                  </button>

                  <div className="mt-4 flex items-center justify-center gap-2 text-white/40">
                    <Lock className="w-3.5 h-3.5" />
                    <span className="text-xs tracking-wider uppercase">256-bit SSL Secured</span>
                  </div>
                </motion.form>
              ) : (
                <motion.div 
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center text-center py-12"
                >
                  <div className="w-16 h-16 rounded-full bg-accent-cyan/20 flex items-center justify-center mb-6">
                    <CheckCircle2 className="w-8 h-8 text-accent-cyan" />
                  </div>
                  <h4 className="text-2xl font-serif text-white mb-4">Request Received</h4>
                  <p className="text-white/60 text-sm leading-relaxed mb-8">
                    Your exclusive consultation has been successfully requested. One of our private travel architects will contact you within 24 hours.
                  </p>
                  <button onClick={() => setSubmitted(false)} className="text-xs tracking-widest uppercase text-accent-cyan border-b border-accent-cyan pb-1">
                    Submit Another Inquiry
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
