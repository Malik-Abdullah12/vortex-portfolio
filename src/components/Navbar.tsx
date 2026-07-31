import React, { useState } from 'react';
import { SiteSettings } from '../types';
import { Sparkles, Shield, Menu, X, ArrowUpRight, Lock } from 'lucide-react';

interface NavbarProps {
  settings: SiteSettings;
  onOpenAdmin: () => void;
  onOpenQuote: () => void;
  isAdminLoggedIn: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  settings,
  onOpenAdmin,
  onOpenQuote,
  isAdminLoggedIn,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/5 bg-[#0E0E10]/90 backdrop-blur-2xl transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        
        {/* Brand Logo & Artist Title */}
        <div className="flex items-center gap-4">
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-400 to-purple-600 p-[1px] shadow-lg shadow-cyan-500/20 group-hover:scale-105 transition-transform duration-300">
              <div className="w-full h-full bg-[#0E0E10] rounded-[11px] flex items-center justify-center">
                <span className="font-heading font-extrabold text-base text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">
                  VX
                </span>
              </div>
            </div>
            <div className="flex flex-col">
              <span className="font-heading font-extrabold text-lg tracking-tight text-white group-hover:text-cyan-400 transition-colors uppercase">
                {settings.artistName || 'VORTEX STUDIO'}
              </span>
              <span className="text-[10px] uppercase tracking-widest text-white/40 font-bold">
                Digital Art & 3D Studio
              </span>
            </div>
          </a>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-white/70">
          <button onClick={() => scrollToSection('gallery')} className="hover:text-cyan-400 transition-colors cursor-pointer">
            Gallery
          </button>
          <button onClick={() => scrollToSection('featured')} className="hover:text-cyan-400 transition-colors cursor-pointer">
            Featured Works
          </button>
          <button onClick={() => scrollToSection('pricing')} className="hover:text-cyan-400 transition-colors cursor-pointer">
            Pricing
          </button>
          <button onClick={() => scrollToSection('contact')} className="hover:text-cyan-400 transition-colors cursor-pointer">
            Contact
          </button>
        </nav>

        {/* Right Action Buttons */}
        <div className="hidden sm:flex items-center gap-3">
          {/* Admin CMS Trigger */}
          <button
            onClick={onOpenAdmin}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
              isAdminLoggedIn 
                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 hover:bg-cyan-500/30' 
                : 'bg-[#16181D] text-white/70 hover:text-white border border-white/10 hover:border-cyan-500/40'
            }`}
            title="Artist Admin Dashboard"
          >
            <Lock className="w-3.5 h-3.5" />
            <span>{isAdminLoggedIn ? 'Admin Studio' : 'Admin Login'}</span>
          </button>

          {/* Primary CTA */}
          <button
            onClick={onOpenQuote}
            className="px-5 py-2.5 rounded-full bg-white hover:bg-zinc-200 text-black text-xs font-bold uppercase tracking-wider shadow-lg hover:scale-105 active:scale-95 transition-all flex items-center gap-2 cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-black" />
            <span>Start an Order</span>
          </button>
        </div>

        {/* Mobile Menu Toggle Button */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-zinc-300 hover:text-white rounded-lg bg-white/5 border border-white/10"
            aria-label="Toggle mobile navigation"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-white/10 bg-[#0E0E10] px-4 pt-4 pb-6 space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-white/5">
            <span className="text-xs text-white/50 font-mono">VORTEX STUDIO MENU</span>
            <button
              onClick={() => { setMobileMenuOpen(false); onOpenAdmin(); }}
              className="text-xs text-cyan-400 hover:underline flex items-center gap-1"
            >
              <Lock className="w-3 h-3" />
              <span>{isAdminLoggedIn ? 'Admin Panel' : 'Owner Login'}</span>
            </button>
          </div>

          <nav className="flex flex-col space-y-3 text-sm font-medium text-zinc-300">
            <button onClick={() => scrollToSection('gallery')} className="text-left py-2 hover:text-cyan-400">
              Gallery & Artwork
            </button>
            <button onClick={() => scrollToSection('featured')} className="text-left py-2 hover:text-cyan-400">
              Featured Client Works
            </button>
            <button onClick={() => scrollToSection('pricing')} className="text-left py-2 hover:text-cyan-400">
              Pricing & Custom Quote
            </button>
            <button onClick={() => scrollToSection('contact')} className="text-left py-2 hover:text-cyan-400">
              Contact & Order Form
            </button>
          </nav>

          <div className="pt-2">
            <button
              onClick={() => { setMobileMenuOpen(false); onOpenQuote(); }}
              className="w-full py-3 rounded-full text-xs font-bold uppercase tracking-wider bg-white text-black flex items-center justify-center gap-2 shadow-lg"
            >
              <Sparkles className="w-4 h-4 text-black" />
              <span>Start an Order</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
