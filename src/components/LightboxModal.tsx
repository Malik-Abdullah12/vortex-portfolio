import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Artwork } from '../types';
import { 
  X, 
  ChevronLeft, 
  ChevronRight, 
  ZoomIn, 
  ZoomOut, 
  RotateCcw, 
  Sparkles, 
  Eye, 
  Heart, 
  Calendar, 
  User, 
  Cpu, 
  Share2, 
  Check,
  Send
} from 'lucide-react';

interface LightboxModalProps {
  art: Artwork | null;
  artworks: Artwork[];
  onClose: () => void;
  onNavigate: (newArt: Artwork) => void;
  onLike: (artId: string) => void;
  onRequestCommissionForArt: (art: Artwork) => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({
  art,
  artworks,
  onClose,
  onNavigate,
  onLike,
  onRequestCommissionForArt,
}) => {
  const [zoomLevel, setZoomLevel] = useState(1);
  const [copied, setCopied] = useState(false);
  const [isLiked, setIsLiked] = useState(false);

  useEffect(() => {
    setZoomLevel(1);
    setIsLiked(false);
  }, [art?.id]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!art) return;
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [art, artworks]);

  if (!art) return null;

  const currentIndex = artworks.findIndex((a) => a.id === art.id);
  const handlePrev = () => {
    if (currentIndex > 0) {
      onNavigate(artworks[currentIndex - 1]);
    } else {
      onNavigate(artworks[artworks.length - 1]);
    }
  };

  const handleNext = () => {
    if (currentIndex < artworks.length - 1) {
      onNavigate(artworks[currentIndex + 1]);
    } else {
      onNavigate(artworks[0]);
    }
  };

  const handleCopyShareLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleLikeClick = () => {
    if (!isLiked) {
      setIsLiked(true);
      onLike(art.id);
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-2xl p-2 sm:p-6 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.3 }}
          className="relative w-full max-w-6xl bg-[#16181D] border border-white/10 rounded-2xl overflow-hidden shadow-2xl flex flex-col lg:flex-row my-auto max-h-[92vh]"
        >
          {/* Top Bar Actions on Mobile / Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-black/70 hover:bg-black border border-white/20 text-white transition-all cursor-pointer"
            title="Close Lightbox (Esc)"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Left Side: High-Res Image Display Area */}
          <div className="relative flex-1 bg-[#090A0C] flex items-center justify-center p-4 min-h-[350px] lg:min-h-[600px] overflow-hidden group select-none">
            {/* Navigation Arrows */}
            <button
              onClick={handlePrev}
              className="absolute left-4 top-1/2 -translate-y-1/2 z-10 p-3 rounded-full bg-black/60 hover:bg-cyan-500 hover:text-black border border-white/10 text-white transition-all shadow-xl cursor-pointer"
              title="Previous Artwork (Left Arrow)"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <button
              onClick={handleNext}
              className="absolute right-4 top-1/2 -translate-y-1/2 z-10 p-3 rounded-full bg-black/60 hover:bg-cyan-500 hover:text-black border border-white/10 text-white transition-all shadow-xl cursor-pointer"
              title="Next Artwork (Right Arrow)"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Zoom Control Bar */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/70 backdrop-blur-md border border-white/10 text-xs text-zinc-300">
              <button
                onClick={() => setZoomLevel((z) => Math.max(0.8, z - 0.25))}
                className="p-1 hover:text-cyan-400 transition-colors"
                title="Zoom Out"
              >
                <ZoomOut className="w-4 h-4" />
              </button>
              <span className="font-mono text-[11px] w-12 text-center">{Math.round(zoomLevel * 100)}%</span>
              <button
                onClick={() => setZoomLevel((z) => Math.min(2.5, z + 0.25))}
                className="p-1 hover:text-cyan-400 transition-colors"
                title="Zoom In"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
              <button
                onClick={() => setZoomLevel(1)}
                className="p-1 hover:text-cyan-400 border-l border-white/20 pl-2 ml-1"
                title="Reset Zoom"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Main Image */}
            <div 
              className="w-full h-full flex items-center justify-center transition-transform duration-200 ease-out"
              style={{ transform: `scale(${zoomLevel})` }}
            >
              <img
                src={art.imageUrl}
                alt={art.title}
                referrerPolicy="no-referrer"
                className="max-h-[75vh] w-auto max-w-full object-contain rounded-lg shadow-2xl"
              />
            </div>
          </div>

          {/* Right Side: Artwork Metadata & Commission Details Sidebar */}
          <div className="w-full lg:w-[380px] bg-[#14161B] border-t lg:border-t-0 lg:border-l border-white/10 p-6 flex flex-col justify-between space-y-6 overflow-y-auto">
            
            <div className="space-y-6">
              {/* Category & Status */}
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-heading font-semibold uppercase tracking-wider">
                  {art.category}
                </span>

                <div className="flex items-center gap-3 text-xs text-zinc-400">
                  <span className="flex items-center gap-1">
                    <Eye className="w-3.5 h-3.5 text-cyan-400" />
                    <span>{art.views?.toLocaleString() || 0}</span>
                  </span>
                  <button
                    onClick={handleLikeClick}
                    className="flex items-center gap-1 hover:text-rose-400 transition-colors cursor-pointer"
                  >
                    <Heart className={`w-3.5 h-3.5 ${isLiked ? 'text-rose-400 fill-rose-400' : 'text-purple-400'}`} />
                    <span>{art.likes + (isLiked ? 1 : 0)}</span>
                  </button>
                </div>
              </div>

              {/* Title & Description */}
              <div className="space-y-2">
                <h2 className="font-heading font-bold text-xl sm:text-2xl text-white leading-tight">
                  {art.title}
                </h2>
                <p className="text-zinc-300 text-xs sm:text-sm leading-relaxed font-light">
                  {art.description}
                </p>
              </div>

              {/* Tools Used & Tags */}
              <div className="space-y-4 pt-2 border-t border-white/5 text-xs">
                {art.software && art.software.length > 0 && (
                  <div className="space-y-2">
                    <span className="text-zinc-400 text-[11px] uppercase tracking-wider font-semibold flex items-center gap-1.5">
                      <Cpu className="w-3.5 h-3.5 text-cyan-400" /> Software & Tools Used
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {art.software.map((sw, i) => (
                        <span key={i} className="px-2.5 py-1 rounded-md bg-white/5 text-zinc-200 text-[11px] border border-white/10 font-medium">
                          {sw}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {art.tags && art.tags.length > 0 && (
                  <div className="space-y-2">
                    <span className="text-zinc-400 text-[11px] uppercase tracking-wider font-semibold">
                      Tags
                    </span>
                    <div className="flex flex-wrap gap-1">
                      {art.tags.map((tag, i) => (
                        <span key={i} className="text-[10px] text-cyan-300/80 bg-cyan-500/10 px-2 py-0.5 rounded font-mono">
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Bottom Actions: Request Order / Share */}
            <div className="space-y-2 pt-4 border-t border-white/10">
              <button
                onClick={() => {
                  onClose();
                  onRequestCommissionForArt(art);
                }}
                className="w-full py-3 px-4 rounded-xl font-heading font-semibold text-xs uppercase tracking-wider bg-white text-black hover:bg-zinc-200 shadow-lg hover:scale-[1.01] transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-black" />
                <span>Order Similar Artwork</span>
              </button>

              <button
                onClick={handleCopyShareLink}
                className="w-full py-2.5 px-4 rounded-xl text-xs font-medium bg-white/5 hover:bg-white/10 text-zinc-300 hover:text-white border border-white/10 flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-400" />
                    <span className="text-emerald-400">Link Copied to Clipboard!</span>
                  </>
                ) : (
                  <>
                    <Share2 className="w-4 h-4 text-zinc-400" />
                    <span>Share Artwork Link</span>
                  </>
                )}
              </button>
            </div>

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
