import React, { useState } from 'react';
import { motion } from 'motion/react';
import { FeaturedProject } from '../types';
import { INITIAL_FEATURED_PROJECTS } from '../data/initialData';
import { Star, ShieldCheck, Cpu, ArrowUpRight, Layers } from 'lucide-react';

export const FeaturedProjects: React.FC = () => {
  const [activeProject, setActiveProject] = useState<FeaturedProject>(INITIAL_FEATURED_PROJECTS[0]);

  return (
    <section id="featured" className="py-24 bg-[#0E0E10] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-heading font-semibold uppercase tracking-widest">
            <Star className="w-3.5 h-3.5" />
            <span>Spotlight Client Projects</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-5xl font-bold tracking-tight text-white">
            Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">Case Studies</span>
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base font-light">
            Deep dive into end-to-end character pipelines, esports rebrands, and high-impact digital art direction.
          </p>
        </div>

        {/* Featured Project Showcase Container */}
        {activeProject && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 glass-panel rounded-3xl p-6 sm:p-10 border border-white/10 bg-[#16181D]">
            
            {/* Left Cover Image & Thumbnails */}
            <div className="lg:col-span-7 space-y-4">
              <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-black/40 border border-white/10">
                <img
                  src={activeProject.coverImage}
                  alt={activeProject.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/10 text-xs font-mono text-cyan-300">
                  {activeProject.year} CASE STUDY
                </div>
              </div>

              {/* Thumbnail Gallery Row */}
              {activeProject.galleryImages.length > 1 && (
                <div className="flex items-center gap-3 overflow-x-auto pb-2">
                  {activeProject.galleryImages.map((img, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveProject({ ...activeProject, coverImage: img })}
                      className={`relative w-24 aspect-video rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${
                        activeProject.coverImage === img ? 'border-cyan-400 scale-95' : 'border-transparent opacity-60 hover:opacity-100'
                      }`}
                    >
                      <img src={img} alt="Gallery thumbnail" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Right Side Info */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
              <div className="space-y-6">
                <div className="space-y-2">
                  <span className="text-xs uppercase font-mono tracking-widest text-cyan-400 font-semibold">
                    {activeProject.category}
                  </span>
                  <h3 className="font-heading font-bold text-2xl sm:text-3xl text-white">
                    {activeProject.title}
                  </h3>
                  <p className="text-sm text-purple-300 font-medium">
                    {activeProject.subtitle}
                  </p>
                </div>

                <p className="text-zinc-300 text-xs sm:text-sm leading-relaxed font-light">
                  {activeProject.description}
                </p>

                {/* Project Details Grid */}
                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/5 text-xs">
                  <div>
                    <span className="text-zinc-500 uppercase font-mono text-[10px] block">Client</span>
                    <span className="font-semibold text-white flex items-center gap-1.5 mt-0.5">
                      <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
                      {activeProject.clientName}
                    </span>
                  </div>
                  <div>
                    <span className="text-zinc-500 uppercase font-mono text-[10px] block">Role</span>
                    <span className="font-semibold text-white mt-0.5 block">{activeProject.role}</span>
                  </div>
                </div>

                {/* Software Badges */}
                <div className="space-y-2 pt-2">
                  <span className="text-zinc-400 text-[11px] font-mono uppercase tracking-wider flex items-center gap-1.5">
                    <Cpu className="w-3.5 h-3.5 text-purple-400" /> Technologies Used
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {activeProject.softwareUsed.map((sw, i) => (
                      <span key={i} className="px-3 py-1 rounded-lg bg-white/5 text-zinc-200 text-xs border border-white/10 font-medium">
                        {sw}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Selector Tabs for Case Studies */}
              <div className="pt-6 border-t border-white/10 flex items-center gap-3">
                {INITIAL_FEATURED_PROJECTS.map((proj) => (
                  <button
                    key={proj.id}
                    onClick={() => setActiveProject(proj)}
                    className={`px-4 py-2 rounded-xl text-xs font-heading font-semibold transition-all cursor-pointer ${
                      activeProject.id === proj.id
                        ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                        : 'bg-white/5 text-zinc-400 hover:text-white border border-white/5'
                    }`}
                  >
                    {proj.title.split('//')[0]}
                  </button>
                ))}
              </div>

            </div>

          </div>
        )}

      </div>
    </section>
  );
};
