import React from 'react';
import { motion } from 'motion/react';
import { ServiceItem, CategoryType } from '../types';
import { 
  Sparkles, 
  Box, 
  UserCheck, 
  Shield, 
  Youtube, 
  Palette, 
  Check, 
  Clock, 
  ArrowRight,
  Layers
} from 'lucide-react';

interface ServicesSectionProps {
  services: ServiceItem[];
  onSelectService: (service: ServiceItem) => void;
}

const ICON_MAP: Record<string, React.ReactNode> = {
  Box: <Box className="w-6 h-6 text-cyan-400" />,
  UserCheck: <UserCheck className="w-6 h-6 text-purple-400" />,
  Shield: <Shield className="w-6 h-6 text-emerald-400" />,
  Youtube: <Youtube className="w-6 h-6 text-rose-400" />,
  Sparkles: <Sparkles className="w-6 h-6 text-amber-400" />,
  Palette: <Palette className="w-6 h-6 text-indigo-400" />,
};

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  services,
  onSelectService,
}) => {
  return (
    <section id="services" className="py-24 bg-[#0B0C0E] relative border-t border-white/5">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[500px] h-[500px] bg-cyan-600/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-[400px] h-[400px] bg-purple-600/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 relative z-10">
        
        {/* Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-heading font-semibold uppercase tracking-widest">
            <Layers className="w-3.5 h-3.5" />
            <span>Commission Services</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-5xl font-bold tracking-tight text-white">
            Tailored Creative <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400">Solutions</span>
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base font-light">
            From single custom avatars to complete 3D game character pipelines and stream rebrands, get transparent pricing and guaranteed delivery timelines.
          </p>
        </div>

        {/* Services Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative rounded-2xl p-8 flex flex-col justify-between transition-all duration-300 ${
                service.popular
                  ? 'bg-[#16181D] border-2 border-cyan-500/50 shadow-2xl shadow-cyan-500/10 scale-[1.02]'
                  : 'bg-[#14161B] border border-white/5 hover:border-white/20'
              }`}
            >
              {/* Popular Badge */}
              {service.popular && (
                <div className="absolute -top-3.5 right-6 px-3 py-1 rounded-full bg-gradient-to-r from-cyan-500 to-purple-600 text-[10px] font-heading font-bold uppercase tracking-wider text-white shadow-lg">
                  Most Requested
                </div>
              )}

              <div className="space-y-6">
                {/* Header Icon & Title */}
                <div className="flex items-start justify-between">
                  <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                    {ICON_MAP[service.iconName] || <Sparkles className="w-6 h-6 text-cyan-400" />}
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] uppercase font-mono tracking-widest text-zinc-500">STARTING FROM</span>
                    <div className="font-heading font-bold text-2xl text-white">
                      ${service.startingPrice}
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <span className="text-xs uppercase font-mono tracking-wider text-cyan-400 font-semibold">
                    {service.category}
                  </span>
                  <h3 className="font-heading font-bold text-xl text-white">
                    {service.title}
                  </h3>
                  <p className="text-zinc-400 text-xs leading-relaxed font-light">
                    {service.description}
                  </p>
                </div>

                {/* Turnaround Time */}
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 text-xs text-zinc-300 font-mono w-fit border border-white/5">
                  <Clock className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Est. Turnaround: <strong>{service.turnaroundTime}</strong></span>
                </div>

                {/* Deliverables list */}
                <div className="space-y-2.5 pt-4 border-t border-white/5">
                  <span className="text-[11px] font-heading font-semibold uppercase tracking-wider text-zinc-400">
                    What's Included:
                  </span>
                  <ul className="space-y-2 text-xs text-zinc-300">
                    {service.includes.map((item, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                        <span className="leading-tight">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-8">
                <button
                  onClick={() => onSelectService(service)}
                  className={`w-full py-3.5 px-4 rounded-xl font-heading font-semibold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer ${
                    service.popular
                      ? 'bg-gradient-to-r from-cyan-500 to-purple-600 text-white shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:scale-[1.01]'
                      : 'bg-white/5 hover:bg-white/10 text-white border border-white/10 hover:border-cyan-500/40'
                  }`}
                >
                  <span>Select & Request Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
