import React from 'react';
import { SiteSettings } from '../types';
import { Sparkles, ArrowUp, Lock, ExternalLink } from 'lucide-react';

interface FooterProps {
  settings: SiteSettings;
  onOpenAdmin: () => void;
}

export const Footer: React.FC<FooterProps> = ({ settings, onOpenAdmin }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#090A0C] border-t border-white/5 pt-16 pb-12 text-zinc-400 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          {/* Brand & Bio */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-cyan-500 to-purple-600 p-[1px]">
                <div className="w-full h-full bg-[#0E0E10] rounded-[11px] flex items-center justify-center font-heading font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">
                  VX
                </div>
              </div>
              <span className="font-heading font-bold text-lg text-white tracking-wider">
                {settings.artistName || 'VORTEX STUDIO'}
              </span>
            </div>
            <p className="text-zinc-400 font-light leading-relaxed max-w-sm">
              {settings.artistTitle || 'Senior 3D Artist, Concept Designer & Digital Illustrator.'} Crafting luxury assets for games, streamers, and global brands.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-4 grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <span className="font-heading font-semibold text-white uppercase text-[11px] tracking-wider block">
                Navigation
              </span>
              <ul className="space-y-1.5 font-light">
                <li><a href="#gallery" className="hover:text-cyan-400 transition-colors">Art Gallery</a></li>
                <li><a href="#featured" className="hover:text-cyan-400 transition-colors">Featured Projects</a></li>
                <li><a href="#pricing" className="hover:text-cyan-400 transition-colors">Pricing & Quote</a></li>
                <li><a href="#contact" className="hover:text-cyan-400 transition-colors">Contact & Orders</a></li>
              </ul>
            </div>

            <div className="space-y-2">
              <span className="font-heading font-semibold text-white uppercase text-[11px] tracking-wider block">
                Connect
              </span>
              <ul className="space-y-1.5 font-light">
                <li><a href={settings.socials.artstation} target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400 transition-colors">ArtStation</a></li>
                <li><a href={settings.socials.behance} target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400 transition-colors">Behance</a></li>
                <li><a href={settings.socials.twitter} target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400 transition-colors">Twitter / X</a></li>
                <li><a href={settings.socials.youtube} target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400 transition-colors">YouTube</a></li>
              </ul>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="md:col-span-3 space-y-3 md:text-right">
            <button
              onClick={scrollToTop}
              className="px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-white border border-white/10 transition-all inline-flex items-center gap-2 cursor-pointer"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-4 h-4 text-cyan-400" />
            </button>
          </div>

        </div>

        {/* Bottom Bar & System Status Bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-zinc-500 text-[11px]">
          <div className="flex items-center gap-3">
            <span>© {new Date().getFullYear()} {settings.artistName || 'VORTEX STUDIO'}. All rights reserved.</span>
            <span className="hidden md:inline text-zinc-700">•</span>
            <span className="hidden md:inline text-zinc-400 font-mono">Dubai • Tokyo • New York</span>
          </div>

          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-zinc-400 font-mono">System Status: <strong className="text-white">Optimized</strong></span>
            </div>

            <button
              onClick={onOpenAdmin}
              className="hover:text-cyan-400 transition-colors flex items-center gap-1 cursor-pointer font-medium"
            >
              <Lock className="w-3 h-3 text-cyan-400" />
              <span>Artist CMS Login</span>
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
