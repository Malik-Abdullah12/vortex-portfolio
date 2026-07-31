import React from 'react';
import { motion } from 'motion/react';
import { Testimonial } from '../types';
import { Star, Quote, MessageSquare, CheckCircle } from 'lucide-react';

interface TestimonialsSectionProps {
  testimonials: Testimonial[];
}

export const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({ testimonials }) => {
  return (
    <section id="testimonials" className="py-24 bg-[#0B0C0E] relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-heading font-semibold uppercase tracking-widest">
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Verified Client Feedback</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-5xl font-bold tracking-tight text-white">
            What Clients <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">Say</span>
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base font-light">
            Trusted by VTubers, stream teams, indie game directors, and top YouTubers around the globe.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((test, index) => (
            <motion.div
              key={test.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-[#16181D] border border-white/5 rounded-2xl p-8 flex flex-col justify-between space-y-6 hover:border-cyan-500/30 transition-all shadow-xl relative group"
            >
              <Quote className="absolute top-6 right-6 w-10 h-10 text-white/5 group-hover:text-cyan-500/10 transition-colors pointer-events-none" />

              <div className="space-y-4 relative z-10">
                {/* Rating Stars */}
                <div className="flex items-center gap-1 text-amber-400">
                  {Array.from({ length: test.rating || 5 }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>

                {/* Content */}
                <p className="text-zinc-300 text-xs sm:text-sm leading-relaxed font-light italic">
                  "{test.content}"
                </p>
              </div>

              {/* Client Info Footer */}
              <div className="pt-4 border-t border-white/5 flex items-center gap-4">
                <img
                  src={test.avatarUrl}
                  alt={test.clientName}
                  referrerPolicy="no-referrer"
                  className="w-12 h-12 rounded-full object-cover border border-cyan-500/30 shadow-md"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5">
                    <h4 className="font-heading font-bold text-sm text-white truncate">
                      {test.clientName}
                    </h4>
                    <CheckCircle className="w-3.5 h-3.5 text-cyan-400 shrink-0" title="Verified Client" />
                  </div>
                  <p className="text-[11px] text-zinc-400 truncate font-light">
                    {test.role}
                  </p>
                  <span className="text-[10px] text-cyan-400/80 font-mono block mt-0.5">
                    {test.projectType}
                  </span>
                </div>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
