import React, { useState } from 'react';
import { motion } from 'motion/react';
import { PricingPackage, CategoryType, QuoteCalculation } from '../types';
import { 
  Check, 
  Sparkles, 
  Calculator, 
  Clock, 
  ArrowRight, 
  ShieldCheck,
  Zap,
  DollarSign
} from 'lucide-react';

interface PricingSectionProps {
  packages: PricingPackage[];
  onSelectPackage: (pkg: PricingPackage) => void;
  onApplyCustomQuote: (quote: QuoteCalculation, estimatedPrice: number) => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({
  packages,
  onSelectPackage,
  onApplyCustomQuote,
}) => {
  const [activeTab, setActiveTab] = useState<'packages' | 'calculator'>('packages');

  // Custom Quote Estimator State
  const [quoteState, setQuoteState] = useState<QuoteCalculation>({
    serviceType: '3D Models',
    complexity: 'Detailed',
    usage: 'Commercial (Monetized)',
    deliverySpeed: 'Standard',
    additionalAssets: [],
  });

  const baseRates: Record<CategoryType, number> = {
    'All': 150,
    '3D Models': 350,
    'Character Design': 180,
    'Logos': 150,
    'PFP': 75,
    'YouTube Branding': 280,
    'Stream Assets': 220,
    'Banners': 120,
    'Gaming': 260,
    'Illustrations': 250,
  };

  const calculateEstimate = (): number => {
    let base = baseRates[quoteState.serviceType] || 200;

    // Complexity multiplier
    if (quoteState.complexity === 'Detailed') base *= 1.35;
    if (quoteState.complexity === 'Ultra High-End') base *= 1.8;

    // Usage rights
    if (quoteState.usage === 'Commercial (Monetized)') base *= 1.25;
    if (quoteState.usage === 'Exclusive Enterprise') base *= 1.6;

    // Speed multiplier
    if (quoteState.deliverySpeed === 'Express (7 Days)') base *= 1.25;
    if (quoteState.deliverySpeed === 'Rush (3 Days)') base *= 1.5;

    // Additional add-ons
    base += quoteState.additionalAssets.length * 45;

    return Math.round(base);
  };

  const estimatedTotal = calculateEstimate();

  const toggleAddon = (addon: string) => {
    setQuoteState(prev => {
      const exists = prev.additionalAssets.includes(addon);
      return {
        ...prev,
        additionalAssets: exists 
          ? prev.additionalAssets.filter(a => a !== addon) 
          : [...prev.additionalAssets, addon]
      };
    });
  };

  return (
    <section id="pricing" className="py-24 bg-[#0E0E10] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-heading font-semibold uppercase tracking-widest">
            <DollarSign className="w-3.5 h-3.5" />
            <span>Transparent Project Rates</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-5xl font-bold tracking-tight text-white">
            Pricing & <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">Custom Quotes</span>
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base font-light">
            Choose from fixed popular packages or build a real-time custom order estimate tailored to your exact budget.
          </p>
        </div>

        {/* Tab Switcher: Packages vs Calculator */}
        <div className="flex justify-center">
          <div className="p-1.5 rounded-2xl bg-[#16181D] border border-white/10 inline-flex gap-2">
            <button
              onClick={() => setActiveTab('packages')}
              className={`px-6 py-2.5 rounded-xl text-xs font-heading font-semibold transition-all cursor-pointer ${
                activeTab === 'packages'
                  ? 'bg-gradient-to-r from-cyan-500 to-purple-600 text-white shadow-lg shadow-cyan-500/20'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              Standard Packages
            </button>
            <button
              onClick={() => setActiveTab('calculator')}
              className={`px-6 py-2.5 rounded-xl text-xs font-heading font-semibold transition-all flex items-center gap-2 cursor-pointer ${
                activeTab === 'calculator'
                  ? 'bg-gradient-to-r from-cyan-500 to-purple-600 text-white shadow-lg shadow-cyan-500/20'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              <Calculator className="w-3.5 h-3.5" />
              <span>Interactive Quote Estimator</span>
            </button>
          </div>
        </div>

        {/* TAB 1: STANDARD PACKAGES GRID */}
        {activeTab === 'packages' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-4">
            {packages.map((pkg, index) => (
              <motion.div
                key={pkg.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className={`relative rounded-3xl p-8 bg-[#16181D] flex flex-col justify-between transition-all ${
                  pkg.popular
                    ? 'border-2 border-cyan-500 shadow-2xl shadow-cyan-500/15 scale-[1.02]'
                    : 'border border-white/5 hover:border-white/20'
                }`}
              >
                {pkg.popular && (
                  <div className="absolute -top-3.5 right-6 px-3 py-1 rounded-full bg-gradient-to-r from-cyan-500 to-purple-600 text-[10px] font-heading font-bold uppercase tracking-wider text-white shadow-lg">
                    BEST VALUE
                  </div>
                )}

                <div className="space-y-6">
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-400 font-semibold">
                      {pkg.category}
                    </span>
                    <h3 className="font-heading font-bold text-2xl text-white mt-1">
                      {pkg.title}
                    </h3>
                    <p className="text-zinc-400 text-xs font-light mt-1">
                      {pkg.subtitle}
                    </p>
                  </div>

                  <div className="flex items-baseline gap-1 py-3 border-y border-white/5">
                    <span className="text-zinc-400 text-sm font-light">$</span>
                    <span className="font-heading font-bold text-4xl text-white">{pkg.price}</span>
                    <span className="text-xs text-zinc-500 font-mono ml-2">/ flat rate</span>
                  </div>

                  <div className="flex items-center gap-2 text-xs text-zinc-300 font-mono">
                    <Clock className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Est. Delivery: {pkg.turnaround}</span>
                  </div>

                  <div className="space-y-3 pt-2">
                    <span className="text-[11px] font-heading font-semibold uppercase text-zinc-400 tracking-wider">
                      Included Package Features:
                    </span>
                    <ul className="space-y-2.5 text-xs text-zinc-300">
                      {pkg.features.map((feat, i) => (
                        <li key={i} className="flex items-start gap-2.5">
                          <Check className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                          <span className="leading-tight">{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-8">
                  <button
                    onClick={() => onSelectPackage(pkg)}
                    className={`w-full py-3.5 px-4 rounded-xl font-heading font-semibold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer ${
                      pkg.popular
                        ? 'bg-gradient-to-r from-cyan-500 to-purple-600 text-white shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40'
                        : 'bg-white/5 hover:bg-white/10 text-white border border-white/10 hover:border-cyan-500/40'
                    }`}
                  >
                    <span>Order Package</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

              </motion.div>
            ))}
          </div>
        )}

        {/* TAB 2: INTERACTIVE CUSTOM QUOTE CALCULATOR */}
        {activeTab === 'calculator' && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            className="glass-panel rounded-3xl p-6 sm:p-10 border border-white/10 bg-[#16181D] grid grid-cols-1 lg:grid-cols-12 gap-8"
          >
            {/* Left Controls */}
            <div className="lg:col-span-8 space-y-8">
              <div>
                <h3 className="font-heading font-bold text-xl text-white flex items-center gap-2">
                  <Calculator className="w-5 h-5 text-cyan-400" />
                  <span>Configure Your Commission Parameters</span>
                </h3>
                <p className="text-xs text-zinc-400 font-light mt-1">
                  Adjust options below to instantly calculate your custom project estimate.
                </p>
              </div>

              {/* Step 1: Service Type */}
              <div className="space-y-3">
                <label className="text-xs font-heading font-semibold uppercase tracking-wider text-cyan-300">
                  1. Select Artwork Category
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {(['3D Models', 'Character Design', 'Logos', 'YouTube Branding', 'Stream Assets', 'Illustrations'] as CategoryType[]).map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setQuoteState({ ...quoteState, serviceType: cat })}
                      className={`p-3 rounded-xl text-xs font-medium text-left transition-all cursor-pointer ${
                        quoteState.serviceType === cat
                          ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/50 shadow-md'
                          : 'bg-white/5 text-zinc-400 hover:text-white border border-white/5'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 2: Detail Complexity */}
              <div className="space-y-3">
                <label className="text-xs font-heading font-semibold uppercase tracking-wider text-cyan-300">
                  2. Detail & Complexity Level
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {(['Standard', 'Detailed', 'Ultra High-End'] as const).map((lvl) => (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => setQuoteState({ ...quoteState, complexity: lvl })}
                      className={`p-3.5 rounded-xl text-left border transition-all cursor-pointer ${
                        quoteState.complexity === lvl
                          ? 'bg-purple-500/20 text-purple-300 border-purple-500/50'
                          : 'bg-white/5 text-zinc-400 hover:text-white border-white/5'
                      }`}
                    >
                      <div className="font-heading font-semibold text-xs text-white">{lvl}</div>
                      <div className="text-[10px] text-zinc-400 font-light mt-0.5">
                        {lvl === 'Standard' && 'Clean lines, standard textures'}
                        {lvl === 'Detailed' && 'High poly sculpt, custom PBR shaders'}
                        {lvl === 'Ultra High-End' && '8K cinematic, complex rig & particles'}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 3: Usage Rights */}
              <div className="space-y-3">
                <label className="text-xs font-heading font-semibold uppercase tracking-wider text-cyan-300">
                  3. License & Usage Rights
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {(['Personal', 'Commercial (Monetized)', 'Exclusive Enterprise'] as const).map((usg) => (
                    <button
                      key={usg}
                      type="button"
                      onClick={() => setQuoteState({ ...quoteState, usage: usg })}
                      className={`p-3.5 rounded-xl text-left border transition-all cursor-pointer ${
                        quoteState.usage === usg
                          ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/50'
                          : 'bg-white/5 text-zinc-400 hover:text-white border-white/5'
                      }`}
                    >
                      <div className="font-heading font-semibold text-xs text-white">{usg}</div>
                      <div className="text-[10px] text-zinc-400 font-light mt-0.5">
                        {usg === 'Personal' && 'Avatars, wall art, non-commercial'}
                        {usg === 'Commercial (Monetized)' && 'YouTube, Twitch, game sales'}
                        {usg === 'Exclusive Enterprise' && 'Full trademark buyout & IP'}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 4: Optional Add-ons */}
              <div className="space-y-3">
                <label className="text-xs font-heading font-semibold uppercase tracking-wider text-cyan-300">
                  4. Add-on Extras (+ $45 each)
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {[
                    'Expression Pack (5 Face Poses)',
                    'Layered Source File (PSD/FBX)',
                    'Animated Loop (GIF/WebM)',
                    'Social Media Header Adaptations',
                    '3D Print Ready STL Mesh',
                    'Rush 72h Priority Delivery'
                  ].map((addon) => {
                    const isChecked = quoteState.additionalAssets.includes(addon);
                    return (
                      <button
                        key={addon}
                        type="button"
                        onClick={() => toggleAddon(addon)}
                        className={`p-2.5 rounded-xl text-xs font-medium text-left flex items-center justify-between transition-all cursor-pointer ${
                          isChecked 
                            ? 'bg-purple-500/20 text-purple-200 border border-purple-500/40' 
                            : 'bg-white/5 text-zinc-400 border border-white/5'
                        }`}
                      >
                        <span className="truncate pr-1">{addon}</span>
                        <Check className={`w-3.5 h-3.5 ${isChecked ? 'text-purple-400' : 'text-zinc-600'}`} />
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Side Live Calculated Card */}
            <div className="lg:col-span-4 bg-[#121419] border border-white/10 rounded-2xl p-6 flex flex-col justify-between space-y-6">
              <div className="space-y-6">
                <div>
                  <span className="text-[10px] uppercase font-mono tracking-widest text-cyan-400 font-semibold">
                    ESTIMATED QUOTE
                  </span>
                  <div className="font-heading font-bold text-4xl text-white mt-2 flex items-baseline gap-1">
                    <span className="text-cyan-400">$</span>
                    <span>{estimatedTotal}</span>
                    <span className="text-xs text-zinc-500 font-normal">USD</span>
                  </div>
                  <p className="text-[11px] text-zinc-400 font-light mt-1">
                    *Estimated total. Includes revisions and full rights as configured.
                  </p>
                </div>

                {/* Summary breakdown */}
                <div className="space-y-2 pt-4 border-t border-white/5 text-xs text-zinc-300 font-mono">
                  <div className="flex justify-between">
                    <span className="text-zinc-400">Category:</span>
                    <span className="text-white">{quoteState.serviceType}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-400">Detail:</span>
                    <span className="text-white">{quoteState.complexity}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-400">License:</span>
                    <span className="text-white">{quoteState.usage}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-400">Add-ons Selected:</span>
                    <span className="text-cyan-400">{quoteState.additionalAssets.length}</span>
                  </div>
                </div>
              </div>

              {/* Action */}
              <button
                onClick={() => onApplyCustomQuote(quoteState, estimatedTotal)}
                className="w-full py-4 rounded-xl font-heading font-semibold text-xs uppercase tracking-wider bg-white text-black hover:bg-zinc-200 shadow-xl transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-black" />
                <span>Apply Quote to Order Form</span>
              </button>
            </div>

          </motion.div>
        )}

      </div>
    </section>
  );
};
