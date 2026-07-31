import React, { useState } from 'react';
import { motion } from 'motion/react';
import { SiteSettings, CategoryType, ContactMessage } from '../types';
import { 
  Send, 
  Mail, 
  MessageSquare, 
  Sparkles, 
  CheckCircle, 
  Paperclip, 
  Clock, 
  DollarSign, 
  ExternalLink,
  ShieldCheck
} from 'lucide-react';

interface ContactSectionProps {
  settings: SiteSettings;
  prefilledCategory?: CategoryType;
  prefilledBudget?: string;
  prefilledDetails?: string;
  onSubmitMessage: (msg: ContactMessage) => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  settings,
  prefilledCategory,
  prefilledBudget,
  prefilledDetails,
  onSubmitMessage,
}) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    discordOrWhatsapp: '',
    serviceType: prefilledCategory || ('3D Models' as CategoryType),
    budgetRange: prefilledBudget || '$300 - $600',
    deadline: '2 Weeks',
    details: prefilledDetails || '',
    attachmentUrl: '',
  });

  const [submitted, setSubmitted] = useState(false);

  // Sync props if prefilled changes
  React.useEffect(() => {
    if (prefilledCategory) {
      setFormData(prev => ({ ...prev, serviceType: prefilledCategory }));
    }
    if (prefilledBudget) {
      setFormData(prev => ({ ...prev, budgetRange: prefilledBudget }));
    }
    if (prefilledDetails) {
      setFormData(prev => ({ ...prev, details: prefilledDetails }));
    }
  }, [prefilledCategory, prefilledBudget, prefilledDetails]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.details) return;

    const newMessage: ContactMessage = {
      id: `msg-${Date.now()}`,
      name: formData.name,
      email: formData.email,
      discordOrWhatsapp: formData.discordOrWhatsapp,
      serviceType: formData.serviceType,
      budgetRange: formData.budgetRange,
      deadline: formData.deadline,
      details: formData.details,
      attachmentUrl: formData.attachmentUrl,
      status: 'unread',
      createdAt: new Date().toISOString().split('T')[0],
    };

    onSubmitMessage(newMessage);
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 bg-[#0B0C0E] relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-heading font-semibold uppercase tracking-widest">
            <Mail className="w-3.5 h-3.5" />
            <span>Start a Project</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-5xl font-bold tracking-tight text-white">
            Order <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">Inquiry & Contact</span>
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base font-light">
            Ready to bring your character or channel branding to life? Submit project details below or message directly via Discord / WhatsApp.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Direct Contact Cards & Social Links */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#16181D] border border-white/10 rounded-3xl p-8 space-y-6">
              <h3 className="font-heading font-bold text-xl text-white">
                Direct Channels
              </h3>
              <p className="text-xs text-zinc-400 leading-relaxed font-light">
                For fast responses regarding urgent deadlines or enterprise partnerships, feel free to reach out directly:
              </p>

              <div className="space-y-4">
                {/* Email */}
                <a
                  href={`mailto:${settings.socials.email}`}
                  className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-cyan-500/40 hover:bg-white/10 transition-all group"
                >
                  <div className="p-3 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 group-hover:scale-110 transition-transform">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-mono tracking-wider text-zinc-400 block">Email Address</span>
                    <span className="text-sm font-semibold text-white group-hover:text-cyan-300 transition-colors">
                      {settings.socials.email}
                    </span>
                  </div>
                </a>

                {/* Discord */}
                <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-purple-500/40 hover:bg-white/10 transition-all group">
                  <div className="p-3 rounded-xl bg-purple-500/10 text-purple-400 border border-purple-500/20 group-hover:scale-110 transition-transform">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-mono tracking-wider text-zinc-400 block">Discord Tag</span>
                    <span className="text-sm font-semibold text-white group-hover:text-purple-300 transition-colors">
                      {settings.socials.discord}
                    </span>
                  </div>
                </div>

                {/* WhatsApp */}
                <a
                  href={`https://wa.me/${settings.socials.whatsapp.replace(/[^0-9]/g, '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-emerald-500/40 hover:bg-white/10 transition-all group"
                >
                  <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 group-hover:scale-110 transition-transform">
                    <Send className="w-5 h-5" />
                  </div>
                  <div className="flex-1 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] uppercase font-mono tracking-wider text-zinc-400 block">WhatsApp Direct</span>
                      <span className="text-sm font-semibold text-white group-hover:text-emerald-300 transition-colors">
                        {settings.socials.whatsapp}
                      </span>
                    </div>
                    <ExternalLink className="w-4 h-4 text-zinc-500 group-hover:text-emerald-400" />
                  </div>
                </a>
              </div>

              {/* Social Media Links */}
              <div className="pt-4 border-t border-white/5 space-y-3">
                <span className="text-xs font-heading font-semibold uppercase tracking-wider text-zinc-400">
                  Follow & Portfolio Networks
                </span>
                <div className="flex flex-wrap gap-2">
                  {[
                    { label: 'ArtStation', url: settings.socials.artstation },
                    { label: 'Behance', url: settings.socials.behance },
                    { label: 'Twitter / X', url: settings.socials.twitter },
                    { label: 'YouTube', url: settings.socials.youtube },
                    { label: 'Instagram', url: settings.socials.instagram }
                  ].map((s, i) => (
                    <a
                      key={i}
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3.5 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-xs text-zinc-300 hover:text-white border border-white/5 hover:border-cyan-500/30 transition-all flex items-center gap-1.5"
                    >
                      <span>{s.label}</span>
                      <ExternalLink className="w-3 h-3 text-zinc-500" />
                    </a>
                  ))}
                </div>
              </div>

            </div>
          </div>

          {/* Right Commission Request Form */}
          <div className="lg:col-span-7">
            <div className="bg-[#16181D] border border-white/10 rounded-3xl p-8 sm:p-10 shadow-2xl">
              
              {submitted ? (
                <div className="py-16 text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto shadow-lg shadow-emerald-500/10">
                    <CheckCircle className="w-8 h-8" />
                  </div>
                  <h3 className="font-heading font-bold text-2xl text-white">
                    Order Request Received!
                  </h3>
                  <p className="text-zinc-300 text-xs sm:text-sm max-w-md mx-auto font-light leading-relaxed">
                    Thank you, <strong>{formData.name}</strong>! I will review your concept details and respond to <strong>{formData.email}</strong> within 24 hours with a formal proposal and schedule.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-4 px-6 py-2.5 rounded-xl text-xs font-semibold bg-white/10 text-white hover:bg-white/20 transition-all"
                  >
                    Send Another Request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <h3 className="font-heading font-bold text-2xl text-white">
                      Submit Order Brief
                    </h3>
                    <p className="text-xs text-zinc-400 font-light mt-1">
                      Fill out the details below for a fast turn-around estimate.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-heading font-semibold text-zinc-300">
                        Your Name / Handle *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. KairosVT"
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-xs placeholder:text-zinc-600 focus:outline-none focus:border-cyan-500/60 transition-colors"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-heading font-semibold text-zinc-300">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="your@email.com"
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-xs placeholder:text-zinc-600 focus:outline-none focus:border-cyan-500/60 transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-heading font-semibold text-zinc-300">
                        Discord or WhatsApp (Optional)
                      </label>
                      <input
                        type="text"
                        value={formData.discordOrWhatsapp}
                        onChange={(e) => setFormData({ ...formData, discordOrWhatsapp: e.target.value })}
                        placeholder="User#1234 or phone"
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-xs placeholder:text-zinc-600 focus:outline-none focus:border-cyan-500/60 transition-colors"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-heading font-semibold text-zinc-300">
                        Service Required *
                      </label>
                      <select
                        value={formData.serviceType}
                        onChange={(e) => setFormData({ ...formData, serviceType: e.target.value as CategoryType })}
                        className="w-full px-4 py-3 rounded-xl bg-[#121419] border border-white/10 text-white text-xs focus:outline-none focus:border-cyan-500/60 transition-colors"
                      >
                        <option value="3D Models">3D Models & Characters</option>
                        <option value="Character Design">Character Design & Illustration</option>
                        <option value="Logos">Mascot Logos & Branding</option>
                        <option value="PFP">Custom Avatar / PFP</option>
                        <option value="YouTube Branding">YouTube Channel Branding</option>
                        <option value="Stream Assets">Stream Overlays & Alerts</option>
                        <option value="Banners">Banners & Headers</option>
                        <option value="Gaming">Gaming Concept Art</option>
                        <option value="Illustrations">Full Scene Digital Art</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-heading font-semibold text-zinc-300">
                        Estimated Budget
                      </label>
                      <input
                        type="text"
                        value={formData.budgetRange}
                        onChange={(e) => setFormData({ ...formData, budgetRange: e.target.value })}
                        placeholder="e.g. $300 - $500"
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-xs placeholder:text-zinc-600 focus:outline-none focus:border-cyan-500/60 transition-colors"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-heading font-semibold text-zinc-300">
                        Desired Deadline
                      </label>
                      <input
                        type="text"
                        value={formData.deadline}
                        onChange={(e) => setFormData({ ...formData, deadline: e.target.value })}
                        placeholder="e.g. Next 2 Weeks"
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-xs placeholder:text-zinc-600 focus:outline-none focus:border-cyan-500/60 transition-colors"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-heading font-semibold text-zinc-300">
                      Project Details & Concept Description *
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={formData.details}
                      onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                      placeholder="Describe your character features, color palette preferences, pose, reference links, intended usage..."
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-xs placeholder:text-zinc-600 focus:outline-none focus:border-cyan-500/60 transition-colors resize-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-heading font-semibold text-zinc-300 flex items-center gap-1.5">
                      <Paperclip className="w-3.5 h-3.5 text-cyan-400" /> Reference Image Link (Drive / Imgur / Dropbox)
                    </label>
                    <input
                      type="url"
                      value={formData.attachmentUrl}
                      onChange={(e) => setFormData({ ...formData, attachmentUrl: e.target.value })}
                      placeholder="https://drive.google.com/..."
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-xs placeholder:text-zinc-600 focus:outline-none focus:border-cyan-500/60 transition-colors"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 rounded-xl font-heading font-semibold text-xs uppercase tracking-wider bg-gradient-to-r from-cyan-500 to-purple-600 text-white shadow-xl shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:scale-[1.01] transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>Submit Commission Inquiry</span>
                  </button>
                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
