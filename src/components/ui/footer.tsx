import Link from "next/link";
import { Globe, Mail, MapPin, ShieldCheck, CreditCard, Lock } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#0a0a0a] border-t border-white/10 pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          
          {/* Brand */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-2">
              <span className="text-2xl font-bold tracking-widest uppercase font-serif text-white">
                Aura
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan" />
            </Link>
            <p className="text-white/60 text-sm leading-relaxed max-w-xs">
              Curating extraordinary journeys for the discerning few. Where luxury meets exclusivity.
            </p>
            <div className="flex items-center gap-4">
              {[Globe, Mail, MapPin].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center text-white/70 hover:text-accent-cyan hover:border-accent-cyan/50 transition-all">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-lg mb-6 text-white">Destinations</h4>
            <ul className="space-y-4">
              {["Amalfi Coast", "Kyoto", "Maldives", "Swiss Alps", "Santorini"].map((link) => (
                <li key={link}>
                  <Link href="#" className="text-sm text-white/60 hover:text-accent-cyan transition-colors">
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif text-lg mb-6 text-white">Contact Us</h4>
            <ul className="space-y-4 text-sm text-white/60">
              <li>1 (800) 555-0199</li>
              <li>concierge@auratravel.com</li>
              <li>100 Avenue des Champs-Élysées</li>
              <li>Paris, France 75008</li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-serif text-lg mb-6 text-white">The Insider</h4>
            <p className="text-sm text-white/60 mb-4">
              Join our exclusive list for private invites and secret destinations.
            </p>
            <form className="flex gap-2">
              <input 
                type="email" 
                placeholder="Email Address" 
                className="bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-sm w-full focus:outline-none focus:border-accent-cyan/50 transition-colors"
              />
              <button className="bg-accent-purple text-white px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-accent-cyan transition-colors">
                Join
              </button>
            </form>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/40">
            © {new Date().getFullYear()} Aura Luxury Travel. All rights reserved.
          </p>
          
          {/* Trust Badges */}
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 text-white/40">
              <ShieldCheck className="w-4 h-4" />
              <span className="text-xs">ATOL Protected</span>
            </div>
            <div className="flex items-center gap-2 text-white/40">
              <Lock className="w-4 h-4" />
              <span className="text-xs">256-bit SSL</span>
            </div>
            <div className="flex items-center gap-2 text-white/40">
              <CreditCard className="w-4 h-4" />
              <span className="text-xs">Secure Payment</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
