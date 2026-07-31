import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Artwork, CategoryType } from '../types';
import { Eye, Heart, Maximize2, Sparkles, Filter, Tag } from 'lucide-react';
import { CategoryFilter } from './CategoryFilter';

interface GalleryProps {
  artworks: Artwork[];
  activeCategory: CategoryType;
  onSelectCategory: (cat: CategoryType) => void;
  onOpenLightbox: (art: Artwork) => void;
  onLikeArt: (artId: string) => void;
}

const ALL_CATEGORIES: CategoryType[] = [
  'All',
  'Character Design',
  '3D Models',
  'Logos',
  'PFP',
  'YouTube Branding',
  'Stream Assets',
  'Banners',
  'Gaming',
  'Illustrations',
];

export const Gallery: React.FC<GalleryProps> = ({
  artworks,
  activeCategory,
  onSelectCategory,
  onOpenLightbox,
  onLikeArt,
}) => {
  const [likedMap, setLikedMap] = useState<Record<string, boolean>>({});

  // Filter artworks based on activeCategory
  const filteredArtworks = activeCategory === 'All'
    ? artworks
    : artworks.filter(a => a.category === activeCategory);

  // Calculate category counts
  const counts: Record<CategoryType, number> = ALL_CATEGORIES.reduce((acc, cat) => {
    if (cat === 'All') {
      acc[cat] = artworks.length;
    } else {
      acc[cat] = artworks.filter(a => a.category === cat).length;
    }
    return acc;
  }, {} as Record<CategoryType, number>);

  const handleLike = (e: React.MouseEvent, artId: string) => {
    e.stopPropagation();
    if (!likedMap[artId]) {
      setLikedMap(prev => ({ ...prev, [artId]: true }));
      onLikeArt(artId);
    }
  };

  return (
    <section id="gallery" className="py-20 bg-[#0E0E10] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Gallery Title Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-semibold uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Digital Portfolio & Commission Showcase</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-5xl font-bold tracking-tight text-white">
            Explore the <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">Masterpieces</span>
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base font-light">
            Filter through original character concepts, 3D sculpts, esports logos, streaming branding assets, and digital paintings.
          </p>
        </div>

        {/* Category Filter Pills */}
        <CategoryFilter
          categories={ALL_CATEGORIES}
          activeCategory={activeCategory}
          onSelectCategory={onSelectCategory}
          counts={counts}
        />

        {/* Masonry Artwork Grid */}
        {filteredArtworks.length === 0 ? (
          <div className="py-20 text-center glass-panel rounded-2xl max-w-md mx-auto space-y-3">
            <Filter className="w-10 h-10 text-zinc-500 mx-auto" />
            <h3 className="font-heading text-lg font-semibold text-white">No Artwork in this Category</h3>
            <p className="text-xs text-zinc-400">Switch category filters or upload new artworks from the admin studio.</p>
            <button
              onClick={() => onSelectCategory('All')}
              className="mt-2 px-4 py-2 rounded-xl bg-cyan-500/20 text-cyan-300 text-xs font-semibold hover:bg-cyan-500/30 transition-colors"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <motion.div 
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            <AnimatePresence>
              {filteredArtworks.map((art, index) => {
                const isLiked = likedMap[art.id];
                const likeCount = art.likes + (isLiked ? 1 : 0);

                return (
                  <motion.div
                    key={art.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                    onClick={() => onOpenLightbox(art)}
                    className="group relative bg-[#16181D] rounded-2xl overflow-hidden border border-white/5 hover:border-cyan-500/40 transition-all duration-300 shadow-lg hover:shadow-cyan-500/10 cursor-pointer flex flex-col justify-between"
                  >
                    {/* Artwork Image Container */}
                    <div className="relative overflow-hidden w-full bg-[#121419]">
                      <img
                        src={art.thumbnailUrl || art.imageUrl}
                        alt={art.title}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="w-full h-auto max-h-[550px] object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                      />

                      {/* Top Overlay Badge & Actions */}
                      <div className="absolute top-3 inset-x-3 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
                        <span className="px-3 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/10 text-[11px] font-heading font-semibold text-cyan-300 uppercase tracking-wider">
                          {art.category}
                        </span>

                        <div className="flex items-center gap-2">
                          <button
                            onClick={(e) => handleLike(e, art.id)}
                            className={`p-2 rounded-full backdrop-blur-md border transition-all ${
                              isLiked 
                                ? 'bg-rose-500/30 border-rose-500/50 text-rose-400' 
                                : 'bg-black/60 border-white/10 text-white hover:text-rose-400 hover:bg-black/80'
                            }`}
                            title="Like artwork"
                          >
                            <Heart className={`w-3.5 h-3.5 ${isLiked ? 'fill-rose-400' : ''}`} />
                          </button>
                          
                          <div className="p-2 rounded-full bg-black/60 border border-white/10 text-white hover:text-cyan-400 hover:bg-black/80 backdrop-blur-md transition-all">
                            <Maximize2 className="w-3.5 h-3.5" />
                          </div>
                        </div>
                      </div>

                      {/* Bottom Gradient Hover Card */}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0E0E10] via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5">
                        <div className="space-y-2 transform translate-y-3 group-hover:translate-y-0 transition-transform duration-300">
                          <h3 className="font-heading font-bold text-lg text-white group-hover:text-cyan-300 transition-colors leading-tight">
                            {art.title}
                          </h3>
                          <p className="text-xs text-zinc-300 line-clamp-2 font-light">
                            {art.description}
                          </p>

                          {/* Software tags */}
                          <div className="flex flex-wrap gap-1.5 pt-1">
                            {art.software.slice(0, 3).map((sw, i) => (
                              <span key={i} className="px-2 py-0.5 rounded text-[10px] font-medium bg-white/10 text-zinc-200 border border-white/10">
                                {sw}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Card Footer Info */}
                    <div className="px-5 py-3.5 bg-[#14161C] border-t border-white/5 flex items-center justify-between text-xs text-zinc-400">
                      <div className="flex items-center gap-3">
                        <span className="flex items-center gap-1 hover:text-white transition-colors">
                          <Eye className="w-3.5 h-3.5 text-cyan-400" />
                          <span>{art.views?.toLocaleString() || 0}</span>
                        </span>
                        <span className="flex items-center gap-1 hover:text-white transition-colors">
                          <Heart className={`w-3.5 h-3.5 ${isLiked ? 'text-rose-400 fill-rose-400' : 'text-purple-400'}`} />
                          <span>{likeCount}</span>
                        </span>
                      </div>

                      <div className="text-[11px] text-zinc-400 font-mono">
                        {art.client || 'Commission Work'}
                      </div>
                    </div>

                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        )}

      </div>
    </section>
  );
};
