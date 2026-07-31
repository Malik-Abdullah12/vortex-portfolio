import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ExternalLink, ArrowUpRight, CheckCircle, Database, Server, Terminal } from 'lucide-react';

interface VercelGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const VercelGuideModal: React.FC<VercelGuideModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-2xl p-4 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="relative w-full max-w-3xl bg-[#16181D] border border-white/10 rounded-3xl p-6 sm:p-10 shadow-2xl space-y-8 my-auto"
        >
          <button
            onClick={onClose}
            className="absolute top-6 right-6 p-2 rounded-full bg-white/5 hover:bg-white/10 text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-heading font-semibold uppercase tracking-widest">
              <Server className="w-3.5 h-3.5" />
              <span>Deployment & Production Guide</span>
            </div>
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-white">
              How to Deploy your Portfolio to <span className="text-cyan-400">Vercel</span> & <span className="text-purple-400">Supabase</span>
            </h2>
            <p className="text-zinc-400 text-xs sm:text-sm font-light leading-relaxed">
              Follow these simple steps to deploy your digital art gallery website live with custom domain and full database persistence.
            </p>
          </div>

          <div className="space-y-6 text-xs text-zinc-300">
            {/* Step 1 */}
            <div className="p-4 rounded-2xl bg-white/5 border border-white/5 space-y-2">
              <div className="flex items-center gap-2 text-cyan-400 font-heading font-bold text-sm">
                <span className="w-6 h-6 rounded-full bg-cyan-500/20 flex items-center justify-center font-mono text-xs">1</span>
                <span>Export Code & Push to GitHub</span>
              </div>
              <p className="text-zinc-400 pl-8">
                Click the <strong>Settings / Export</strong> menu in AI Studio to export as a ZIP file or commit directly to a GitHub repository.
              </p>
            </div>

            {/* Step 2 */}
            <div className="p-4 rounded-2xl bg-white/5 border border-white/5 space-y-2">
              <div className="flex items-center gap-2 text-purple-400 font-heading font-bold text-sm">
                <span className="w-6 h-6 rounded-full bg-purple-500/20 flex items-center justify-center font-mono text-xs">2</span>
                <span>Create a Free Supabase Project & Storage Bucket</span>
              </div>
              <p className="text-zinc-400 pl-8">
                Go to <a href="https://supabase.com" target="_blank" rel="noopener noreferrer" className="text-purple-300 underline font-semibold">supabase.com</a>, create a project, and create a public Storage Bucket named <code className="text-cyan-300 bg-black/40 px-2 py-0.5 rounded font-mono">artwork-gallery</code>.
              </p>
            </div>

            {/* Step 3 */}
            <div className="p-4 rounded-2xl bg-white/5 border border-white/5 space-y-2">
              <div className="flex items-center gap-2 text-emerald-400 font-heading font-bold text-sm">
                <span className="w-6 h-6 rounded-full bg-emerald-500/20 flex items-center justify-center font-mono text-xs">3</span>
                <span>Import Repository on Vercel</span>
              </div>
              <p className="text-zinc-400 pl-8">
                Visit <a href="https://vercel.com/new" target="_blank" rel="noopener noreferrer" className="text-emerald-300 underline font-semibold">vercel.com/new</a>, import your GitHub repo, select framework preset <strong>Vite</strong>, and set environment variables:
              </p>
              <div className="ml-8 p-3 rounded-xl bg-black/60 border border-white/10 font-mono text-[11px] text-cyan-300 space-y-1">
                <div>VITE_SUPABASE_URL = "https://your-project.supabase.co"</div>
                <div>VITE_SUPABASE_ANON_KEY = "your-anon-key"</div>
              </div>
            </div>

            {/* Step 4 */}
            <div className="p-4 rounded-2xl bg-white/5 border border-white/5 space-y-2">
              <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm">
                <span className="w-6 h-6 rounded-full bg-amber-500/20 flex items-center justify-center font-mono text-xs">4</span>
                <span>Click Deploy & Link Custom Domain</span>
              </div>
              <p className="text-zinc-400 pl-8">
                Hit Deploy! Vercel will build your static application in seconds. You can then add your custom domain (e.g. <code className="text-amber-300">vortexart.studio</code>) in Vercel Settings.
              </p>
            </div>
          </div>

          <div className="pt-2 flex justify-end">
            <button
              onClick={onClose}
              className="px-6 py-2.5 rounded-xl text-xs font-semibold bg-cyan-500 text-black hover:bg-cyan-400 transition-colors cursor-pointer"
            >
              Got it, Close Guide
            </button>
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
};
