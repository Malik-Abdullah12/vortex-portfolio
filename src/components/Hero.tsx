import React from 'react';
import { motion } from 'motion/react';
import { SiteSettings, Artwork } from '../types';
import { Sparkles, ArrowRight, Eye, Star, Layers, ShieldCheck, Play } from 'lucide-react';

interface HeroProps {
  settings: SiteSettings;
  featuredArt?: Artwork;
  onViewGallery: () => void;
  onStartCommission: () => void;
  onOpenArtLightbox: (art: Artwork) => void;
}

export const Hero: React.FC<HeroProps> = ({
  settings,
  featuredArt,
  onViewGallery,
  onStartCommission,
  onOpenArtLightbox,
}) => {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center pt-12 pb-20 overflow-hidden bg-[#0E0E10]">
      {/* Background Animated Glowing Meshes */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-cyan-600/20 via-purple-600/15 to-transparent rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 right-[-10%] w-[450px] h-[450px] bg-purple-600/15 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-10 left-[-5%] w-[400px] h-[400px] bg-cyan-600/10 rounded-full blur-[90px] pointer-events-none" />

      {/* Grid Overlay Line Pattern */}
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none" 
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.4) 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Hero Content */}
          <motion.div 
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-8 text-center lg:text-left"
          >
            {/* Tagline Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-xs font-semibold uppercase tracking-widest text-cyan-400">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
              <span>Premium Digital Art & 3D Character Studio</span>
            </div>

            {/* Main Headline */}
            <div className="space-y-4">
              <h1 className="font-heading text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tighter text-white leading-[1.08]">
                Turning Ideas into{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400">
                  Digital Reality.
                </span>
              </h1>
              <p className="text-zinc-400 text-base sm:text-lg max-w-2xl font-light leading-relaxed mx-auto lg:mx-0">
                {settings.bio || 
                  'Specializing in high-end 3D Character Models, Gaming Characters, Logos, PFP Illustrations, YouTube Branding, and Stream Assets for creators and studios worldwide.'}
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                onClick={onStartCommission}
                className="w-full sm:w-auto px-8 py-4 rounded-full font-heading font-bold text-xs uppercase tracking-wider bg-white text-black hover:bg-zinc-200 shadow-xl hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-3 cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-black" />
                <span>Start an Order</span>
              </button>

              <button
                onClick={onViewGallery}
                className="w-full sm:w-auto px-8 py-4 rounded-full font-heading font-semibold text-xs uppercase tracking-wider bg-[#16181D] hover:bg-[#1f222a] text-white/80 border border-white/10 hover:border-cyan-500/50 transition-all flex items-center justify-center gap-3 group cursor-pointer"
              >
                <span>View Gallery</span>
                <ArrowRight className="w-4 h-4 text-zinc-400 group-hover:text-cyan-400 group-hover:translate-x-1 transition-all" />
              </button>
            </div>

            {/* Quick Metrics Bar */}
            <div className="pt-8 grid grid-cols-3 gap-4 border-t border-white/10 max-w-lg mx-auto lg:mx-0">
              <div className="text-center lg:text-left">
                <div className="font-heading font-bold text-2xl sm:text-3xl text-white">250+</div>
                <div className="text-xs text-zinc-400 font-medium tracking-wide">Projects Completed</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="font-heading font-bold text-2xl sm:text-3xl text-cyan-400 flex items-center justify-center lg:justify-start gap-1">
                  <span>4.9</span>
                  <Star className="w-5 h-5 fill-cyan-400 text-cyan-400 inline" />
                </div>
                <div className="text-xs text-zinc-400 font-medium tracking-wide">Client Rating</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="font-heading font-bold text-2xl sm:text-3xl text-purple-400">100%</div>
                <div className="text-xs text-zinc-400 font-medium tracking-wide">On-Time Delivery</div>
              </div>
            </div>
          </motion.div>

          {/* Right Hero Showcase Showcase Artwork Card */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 relative"
          >
            {/* Glowing Border Wrap */}
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 via-purple-600 to-pink-500 rounded-2xl blur-xl opacity-40 group-hover:opacity-75 transition duration-700 pointer-events-none" />
              
              <div className="relative rounded-2xl overflow-hidden glass-panel border border-white/10 bg-[#16181D] shadow-2xl">
                
                {/* Artwork Image */}
                <div 
                  className="relative aspect-[4/5] overflow-hidden cursor-pointer"
                  onClick={() => featuredArt && onOpenArtLightbox(featuredArt)}
                >
                  <img
                    src={featuredArt?.imageUrl || settings.heroImage}
                    alt={featuredArt?.title || 'Featured Artwork'}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0E0E10] via-transparent to-black/20" />

                  {/* Top Badge */}
                  <div className="absolute top-4 left-4 flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-xs font-semibold text-cyan-300">
                    <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                    <span>FEATURED WORK</span>
                  </div>

                  {/* Floating Click to View Trigger */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/40 backdrop-blur-xs">
                    <div className="px-5 py-2.5 rounded-full bg-cyan-500 text-black font-heading font-bold text-xs uppercase tracking-wider flex items-center gap-2 shadow-2xl scale-95 group-hover:scale-100 transition-transform">
                      <Eye className="w-4 h-4" />
                      <span>Inspect Artwork</span>
                    </div>
                  </div>

                  {/* Artwork Meta Overlay */}
                  <div className="absolute bottom-0 inset-x-0 p-6 space-y-2">
                    <span className="text-xs uppercase tracking-widest text-cyan-400 font-semibold font-heading">
                      {featuredArt?.category || '3D Character Model'}
                    </span>
                    <h3 className="font-heading font-bold text-2xl text-white group-hover:text-cyan-300 transition-colors">
                      {featuredArt?.title || 'CYBER-VALKYRIE // 01'}
                    </h3>
                    <div className="flex flex-wrap gap-2 pt-1">
                      {(featuredArt?.software || ['Blender 4.2', 'ZBrush', 'Unreal Engine 5']).map((sw, i) => (
                        <span key={i} className="px-2.5 py-0.5 rounded-md text-[10px] font-medium bg-white/10 text-zinc-300 backdrop-blur-md border border-white/10">
                          {sw}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer Bar inside Card */}
                <div className="px-6 py-4 bg-[#121419] border-t border-white/5 flex items-center justify-between text-xs text-zinc-400">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-400" />
                    <span>Client: <strong className="text-zinc-200">{featuredArt?.client || 'Neoniq Games'}</strong></span>
                  </div>
                  <div className="text-cyan-400 font-mono">
                    {featuredArt?.views?.toLocaleString() || '14,250'} VIEWS
                  </div>
                </div>

              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
