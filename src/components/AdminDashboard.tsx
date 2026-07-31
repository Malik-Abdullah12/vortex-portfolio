import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Artwork, 
  ServiceItem, 
  Testimonial, 
  PricingPackage, 
  ContactMessage, 
  SiteSettings, 
  CategoryType 
} from '../types';
import { 
  processImageUpload 
} from '../lib/storage';
import { 
  testSupabaseConnection 
} from '../lib/supabase';
import { 
  X, 
  Lock, 
  UploadCloud, 
  Trash2, 
  Edit3, 
  Plus, 
  Check, 
  Database, 
  Layers, 
  MessageSquare, 
  Star, 
  DollarSign, 
  Settings, 
  Sparkles, 
  Eye, 
  CheckCircle,
  AlertCircle,
  ExternalLink,
  RefreshCw,
  LogOut
} from 'lucide-react';

interface AdminDashboardProps {
  isOpen: boolean;
  onClose: () => void;
  artworks: Artwork[];
  services: ServiceItem[];
  testimonials: Testimonial[];
  pricing: PricingPackage[];
  messages: ContactMessage[];
  settings: SiteSettings;
  isAdminLoggedIn: boolean;
  onLogin: (pass: string) => boolean;
  onLogout: () => void;
  onSaveArtwork: (art: Artwork) => void;
  onDeleteArtwork: (id: string) => void;
  onSaveService: (srv: ServiceItem) => void;
  onDeleteService: (id: string) => void;
  onSaveTestimonial: (t: Testimonial) => void;
  onDeleteTestimonial: (id: string) => void;
  onSavePricing: (p: PricingPackage) => void;
  onDeletePricing: (id: string) => void;
  onUpdateMessageStatus: (id: string, status: ContactMessage['status']) => void;
  onDeleteMessage: (id: string) => void;
  onSaveSettings: (st: SiteSettings) => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  isOpen,
  onClose,
  artworks,
  services,
  testimonials,
  pricing,
  messages,
  settings,
  isAdminLoggedIn,
  onLogin,
  onLogout,
  onSaveArtwork,
  onDeleteArtwork,
  onSaveService,
  onDeleteService,
  onSaveTestimonial,
  onDeleteTestimonial,
  onSavePricing,
  onDeletePricing,
  onUpdateMessageStatus,
  onDeleteMessage,
  onSaveSettings,
}) => {
  const [passInput, setPassInput] = useState('');
  const [loginError, setLoginError] = useState('');
  const [activeTab, setActiveTab] = useState<'artworks' | 'services' | 'testimonials' | 'pricing' | 'messages' | 'settings'>('artworks');

  // Artwork Editor Modal / State
  const [editingArt, setEditingArt] = useState<Partial<Artwork> | null>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState('');

  // Service Editor State
  const [editingService, setEditingService] = useState<Partial<ServiceItem> | null>(null);

  // Testimonial Editor State
  const [editingTestimonial, setEditingTestimonial] = useState<Partial<Testimonial> | null>(null);

  // Pricing Editor State
  const [editingPricing, setEditingPricing] = useState<Partial<PricingPackage> | null>(null);

  // Supabase Testing State
  const [settingsState, setSettingsState] = useState<SiteSettings>(settings);
  const [supabaseTestResult, setSupabaseTestResult] = useState<{ success: boolean; message: string } | null>(null);
  const [testingConnection, setTestingConnection] = useState(false);

  React.useEffect(() => {
    setSettingsState(settings);
  }, [settings]);

  if (!isOpen) return null;

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const ok = onLogin(passInput);
    if (!ok) {
      setLoginError('Invalid Admin Password. Default is: admin123');
    } else {
      setLoginError('');
      setPassInput('');
    }
  };

  // Drag and Drop Upload Handler for Artworks
  const handleFileUpload = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setUploading(true);
    setUploadProgress(`Optimizing ${files.length} artwork file(s)...`);

    try {
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        const res = await processImageUpload(file, settingsState);
        
        const newArt: Artwork = {
          id: `art-${Date.now()}-${i}`,
          title: file.name.replace(/\.[^/.]+$/, "").toUpperCase(),
          description: 'Custom uploaded digital artwork.',
          category: 'Character Design',
          tags: ['Artwork', 'Digital', 'New'],
          imageUrl: res.imageUrl,
          thumbnailUrl: res.thumbnailUrl,
          featured: false,
          software: ['Photoshop', 'Blender'],
          aspectRatio: 'square',
          views: 1,
          likes: 0,
          createdAt: new Date().toISOString().split('T')[0],
        };
        onSaveArtwork(newArt);
      }
      setUploadProgress('Done! Artworks uploaded & added to gallery.');
    } catch (err: any) {
      setUploadProgress(`Upload error: ${err.message}`);
    } finally {
      setUploading(false);
    }
  };

  const handleTestSupabase = async () => {
    setTestingConnection(true);
    setSupabaseTestResult(null);
    const res = await testSupabaseConnection(
      settingsState.supabaseConfig.url,
      settingsState.supabaseConfig.anonKey
    );
    setSupabaseTestResult(res);
    setTestingConnection(false);
  };

  const handleSaveSettingsForm = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveSettings(settingsState);
    alert('Site & Supabase settings saved successfully!');
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-2xl p-3 sm:p-6 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.96 }}
          className="relative w-full max-w-6xl bg-[#121419] border border-white/10 rounded-3xl overflow-hidden shadow-2xl my-auto min-h-[85vh] flex flex-col"
        >
          {/* Top Bar Header */}
          <div className="px-6 py-4 bg-[#16181D] border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
                <Lock className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-heading font-bold text-lg text-white">
                  ARTIST STUDIO CMS // ADMIN PANEL
                </h2>
                <p className="text-[11px] text-zinc-400 font-mono">
                  Full control over Artworks, Services, Testimonials, Pricing & Supabase DB
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              {isAdminLoggedIn && (
                <button
                  onClick={onLogout}
                  className="px-3 py-1.5 rounded-lg text-xs font-medium text-rose-400 hover:bg-rose-500/10 border border-rose-500/30 transition-colors flex items-center gap-1.5"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Logout</span>
                </button>
              )}
              <button
                onClick={onClose}
                className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* LOGIN SCREEN IF NOT AUTHENTICATED */}
          {!isAdminLoggedIn ? (
            <div className="flex-1 flex items-center justify-center p-8">
              <div className="w-full max-w-md glass-panel p-8 rounded-2xl border border-white/10 bg-[#16181D] space-y-6">
                <div className="text-center space-y-2">
                  <div className="w-12 h-12 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 flex items-center justify-center mx-auto">
                    <Lock className="w-6 h-6" />
                  </div>
                  <h3 className="font-heading font-bold text-xl text-white">Owner Password Required</h3>
                  <p className="text-xs text-zinc-400 font-light">
                    Enter your admin PIN to access artwork upload, editing, messages, and settings.
                  </p>
                </div>

                <form onSubmit={handleLoginSubmit} className="space-y-4">
                  <div>
                    <input
                      type="password"
                      required
                      value={passInput}
                      onChange={(e) => setPassInput(e.target.value)}
                      placeholder="Enter Admin Password (Default: admin123)"
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-xs placeholder:text-zinc-600 focus:outline-none focus:border-cyan-500/60"
                    />
                  </div>

                  {loginError && (
                    <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{loginError}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    className="w-full py-3 rounded-xl font-heading font-semibold text-xs uppercase tracking-wider bg-gradient-to-r from-cyan-500 to-purple-600 text-white shadow-lg shadow-cyan-500/20 hover:scale-[1.01] transition-all"
                  >
                    Unlock Studio CMS
                  </button>
                </form>
              </div>
            </div>
          ) : (
            /* ADMIN CMS CONTENT AREA */
            <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
              
              {/* Left Sidebar Navigation */}
              <div className="w-full lg:w-64 bg-[#0E0E10] border-b lg:border-b-0 lg:border-r border-white/10 p-4 space-y-2 shrink-0">
                <button
                  onClick={() => setActiveTab('artworks')}
                  className={`w-full p-3 rounded-xl text-xs font-heading font-semibold text-left flex items-center gap-3 transition-all cursor-pointer ${
                    activeTab === 'artworks' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40' : 'text-zinc-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <Layers className="w-4 h-4" />
                  <span>Artworks ({artworks.length})</span>
                </button>

                <button
                  onClick={() => setActiveTab('services')}
                  className={`w-full p-3 rounded-xl text-xs font-heading font-semibold text-left flex items-center gap-3 transition-all cursor-pointer ${
                    activeTab === 'services' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40' : 'text-zinc-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Services ({services.length})</span>
                </button>

                <button
                  onClick={() => setActiveTab('pricing')}
                  className={`w-full p-3 rounded-xl text-xs font-heading font-semibold text-left flex items-center gap-3 transition-all cursor-pointer ${
                    activeTab === 'pricing' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40' : 'text-zinc-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <DollarSign className="w-4 h-4" />
                  <span>Pricing Packages</span>
                </button>

                <button
                  onClick={() => setActiveTab('testimonials')}
                  className={`w-full p-3 rounded-xl text-xs font-heading font-semibold text-left flex items-center gap-3 transition-all cursor-pointer ${
                    activeTab === 'testimonials' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40' : 'text-zinc-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <Star className="w-4 h-4" />
                  <span>Testimonials</span>
                </button>

                <button
                  onClick={() => setActiveTab('messages')}
                  className={`w-full p-3 rounded-xl text-xs font-heading font-semibold text-left flex items-center justify-between transition-all cursor-pointer ${
                    activeTab === 'messages' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40' : 'text-zinc-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <MessageSquare className="w-4 h-4" />
                    <span>Inquiries</span>
                  </div>
                  {messages.filter(m => m.status === 'unread').length > 0 && (
                    <span className="px-2 py-0.5 rounded-full bg-rose-500 text-white font-mono text-[10px]">
                      {messages.filter(m => m.status === 'unread').length}
                    </span>
                  )}
                </button>

                <button
                  onClick={() => setActiveTab('settings')}
                  className={`w-full p-3 rounded-xl text-xs font-heading font-semibold text-left flex items-center gap-3 transition-all cursor-pointer ${
                    activeTab === 'settings' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40' : 'text-zinc-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <Database className="w-4 h-4" />
                  <span>Supabase & Settings</span>
                </button>
              </div>

              {/* Main Content Pane */}
              <div className="flex-1 p-6 overflow-y-auto space-y-6">
                
                {/* TAB 1: ARTWORKS MANAGEMENT */}
                {activeTab === 'artworks' && (
                  <div className="space-y-6">
                    {/* Upload Dropzone */}
                    <div className="p-8 rounded-2xl bg-[#16181D] border-2 border-dashed border-cyan-500/40 text-center space-y-4 hover:border-cyan-400 transition-colors relative">
                      <input
                        type="file"
                        multiple
                        accept="image/*"
                        onChange={(e) => handleFileUpload(e.target.files)}
                        className="absolute inset-0 opacity-0 cursor-pointer z-10"
                      />
                      <UploadCloud className="w-10 h-10 text-cyan-400 mx-auto" />
                      <div>
                        <h4 className="font-heading font-bold text-base text-white">
                          Drag & Drop Artwork Files or Click to Upload
                        </h4>
                        <p className="text-xs text-zinc-400 mt-1">
                          Supports PNG, JPG, WebP. Automatic WebP optimization & thumbnail generation enabled.
                        </p>
                      </div>
                      {uploadProgress && (
                        <p className="text-xs font-mono text-cyan-300 bg-cyan-500/10 px-3 py-1 rounded-full inline-block">
                          {uploadProgress}
                        </p>
                      )}
                    </div>

                    {/* New Artwork Manual Trigger */}
                    <div className="flex justify-between items-center">
                      <h3 className="font-heading font-bold text-lg text-white">
                        Gallery Items ({artworks.length})
                      </h3>
                      <button
                        onClick={() => setEditingArt({
                          id: `art-${Date.now()}`,
                          title: 'NEW ARTWORK',
                          description: '',
                          category: 'Character Design',
                          tags: ['Digital Art'],
                          imageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1600&auto=format&fit=crop',
                          featured: false,
                          software: ['Photoshop', 'Blender'],
                          aspectRatio: 'square',
                          views: 1,
                          likes: 0,
                          createdAt: new Date().toISOString().split('T')[0]
                        })}
                        className="px-4 py-2 rounded-xl text-xs font-semibold bg-cyan-500 text-black flex items-center gap-1.5 hover:bg-cyan-400 transition-colors"
                      >
                        <Plus className="w-4 h-4" />
                        <span>Add Artwork Manually</span>
                      </button>
                    </div>

                    {/* Artworks List Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      {artworks.map((art) => (
                        <div key={art.id} className="bg-[#16181D] border border-white/5 rounded-xl overflow-hidden p-3 flex gap-3 items-center justify-between">
                          <img
                            src={art.thumbnailUrl || art.imageUrl}
                            alt={art.title}
                            className="w-16 h-16 rounded-lg object-cover bg-black"
                            referrerPolicy="no-referrer"
                          />
                          <div className="flex-1 min-w-0 space-y-1">
                            <h4 className="font-heading font-semibold text-xs text-white truncate">
                              {art.title}
                            </h4>
                            <span className="text-[10px] text-cyan-400 font-mono block">
                              {art.category} {art.featured && '• FEATURED'}
                            </span>
                          </div>
                          <div className="flex items-center gap-1">
                            <button
                              onClick={() => setEditingArt(art)}
                              className="p-1.5 rounded-lg bg-white/5 text-zinc-300 hover:text-cyan-400 hover:bg-white/10"
                            >
                              <Edit3 className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => onDeleteArtwork(art.id)}
                              className="p-1.5 rounded-lg bg-rose-500/10 text-rose-400 hover:bg-rose-500/20"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* TAB 2: SERVICES MANAGEMENT */}
                {activeTab === 'services' && (
                  <div className="space-y-6">
                    <div className="flex justify-between items-center">
                      <h3 className="font-heading font-bold text-lg text-white">
                        Commission Services ({services.length})
                      </h3>
                      <button
                        onClick={() => setEditingService({
                          id: `srv-${Date.now()}`,
                          title: 'New Custom Service',
                          category: 'Character Design',
                          description: 'Service description here...',
                          startingPrice: 200,
                          turnaroundTime: '5-7 Days',
                          includes: ['High Resolution Source Files', 'Commercial Rights'],
                          iconName: 'Sparkles',
                          popular: false
                        })}
                        className="px-4 py-2 rounded-xl text-xs font-semibold bg-cyan-500 text-black flex items-center gap-1.5 hover:bg-cyan-400"
                      >
                        <Plus className="w-4 h-4" />
                        <span>Add Service</span>
                      </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {services.map((srv) => (
                        <div key={srv.id} className="bg-[#16181D] border border-white/5 rounded-2xl p-5 space-y-3 flex flex-col justify-between">
                          <div>
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-mono text-cyan-400">{srv.category}</span>
                              <span className="font-heading font-bold text-base text-white">${srv.startingPrice}</span>
                            </div>
                            <h4 className="font-heading font-bold text-base text-white mt-1">{srv.title}</h4>
                            <p className="text-xs text-zinc-400 mt-1 font-light">{srv.description}</p>
                          </div>
                          <div className="pt-3 border-t border-white/5 flex items-center justify-between">
                            <span className="text-[10px] text-zinc-500">Est: {srv.turnaroundTime}</span>
                            <div className="flex items-center gap-2">
                              <button onClick={() => setEditingService(srv)} className="p-1.5 rounded-lg bg-white/5 text-zinc-300 hover:text-cyan-400">
                                <Edit3 className="w-4 h-4" />
                              </button>
                              <button onClick={() => onDeleteService(srv.id)} className="p-1.5 rounded-lg bg-rose-500/10 text-rose-400 hover:bg-rose-500/20">
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* TAB 3: PRICING PACKAGES */}
                {activeTab === 'pricing' && (
                  <div className="space-y-6">
                    <div className="flex justify-between items-center">
                      <h3 className="font-heading font-bold text-lg text-white">
                        Pricing Tier Packages ({pricing.length})
                      </h3>
                      <button
                        onClick={() => setEditingPricing({
                          id: `pkg-${Date.now()}`,
                          title: 'New Package',
                          subtitle: 'Package description...',
                          price: 199,
                          popular: false,
                          category: 'Character Design',
                          turnaround: '5 Days',
                          features: ['High Resolution PNG', 'Commercial Rights']
                        })}
                        className="px-4 py-2 rounded-xl text-xs font-semibold bg-cyan-500 text-black flex items-center gap-1.5 hover:bg-cyan-400"
                      >
                        <Plus className="w-4 h-4" />
                        <span>Add Pricing Package</span>
                      </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {pricing.map((pkg) => (
                        <div key={pkg.id} className="bg-[#16181D] border border-white/5 rounded-2xl p-5 space-y-4">
                          <div className="flex justify-between items-start">
                            <div>
                              <span className="text-[10px] text-cyan-400 font-mono">{pkg.category}</span>
                              <h4 className="font-heading font-bold text-base text-white">{pkg.title}</h4>
                            </div>
                            <span className="font-heading font-bold text-xl text-white">${pkg.price}</span>
                          </div>
                          <div className="flex gap-2">
                            <button onClick={() => setEditingPricing(pkg)} className="flex-1 py-1.5 rounded-lg bg-white/5 text-xs text-zinc-300 hover:text-cyan-400">
                              Edit
                            </button>
                            <button onClick={() => onDeletePricing(pkg.id)} className="px-3 py-1.5 rounded-lg bg-rose-500/10 text-xs text-rose-400">
                              Delete
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* TAB 4: TESTIMONIALS */}
                {activeTab === 'testimonials' && (
                  <div className="space-y-6">
                    <div className="flex justify-between items-center">
                      <h3 className="font-heading font-bold text-lg text-white">
                        Client Testimonials ({testimonials.length})
                      </h3>
                      <button
                        onClick={() => setEditingTestimonial({
                          id: `t-${Date.now()}`,
                          clientName: 'New Client',
                          role: 'VTuber / Content Creator',
                          avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=300&auto=format&fit=crop',
                          content: 'Amazing work delivered ahead of schedule!',
                          rating: 5,
                          projectType: '3D Character',
                          date: '2026'
                        })}
                        className="px-4 py-2 rounded-xl text-xs font-semibold bg-cyan-500 text-black flex items-center gap-1.5 hover:bg-cyan-400"
                      >
                        <Plus className="w-4 h-4" />
                        <span>Add Testimonial</span>
                      </button>
                    </div>

                    <div className="space-y-3">
                      {testimonials.map((t) => (
                        <div key={t.id} className="bg-[#16181D] border border-white/5 rounded-xl p-4 flex items-center justify-between gap-4">
                          <div className="flex items-center gap-3">
                            <img src={t.avatarUrl} alt={t.clientName} className="w-10 h-10 rounded-full object-cover" referrerPolicy="no-referrer" />
                            <div>
                              <h4 className="font-heading font-bold text-xs text-white">{t.clientName}</h4>
                              <p className="text-[11px] text-zinc-400 font-light">"{t.content}"</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <button onClick={() => setEditingTestimonial(t)} className="p-1.5 rounded-lg bg-white/5 text-zinc-300 hover:text-cyan-400">
                              <Edit3 className="w-4 h-4" />
                            </button>
                            <button onClick={() => onDeleteTestimonial(t.id)} className="p-1.5 rounded-lg bg-rose-500/10 text-rose-400">
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* TAB 5: CONTACT INQUIRIES INBOX */}
                {activeTab === 'messages' && (
                  <div className="space-y-6">
                    <h3 className="font-heading font-bold text-lg text-white">
                      Commission Inbox ({messages.length})
                    </h3>

                    {messages.length === 0 ? (
                      <div className="py-12 text-center text-zinc-500 text-xs">
                        No client inquiries received yet.
                      </div>
                    ) : (
                      <div className="space-y-4">
                        {messages.map((msg) => (
                          <div key={msg.id} className={`p-5 rounded-2xl border transition-all ${msg.status === 'unread' ? 'bg-[#181B22] border-cyan-500/50' : 'bg-[#14161B] border-white/5'}`}>
                            <div className="flex justify-between items-start">
                              <div>
                                <div className="flex items-center gap-2">
                                  <h4 className="font-heading font-bold text-sm text-white">{msg.name}</h4>
                                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-300">
                                    {msg.serviceType}
                                  </span>
                                  {msg.status === 'unread' && (
                                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 font-bold">
                                      NEW
                                    </span>
                                  )}
                                </div>
                                <p className="text-xs text-zinc-400 mt-1">
                                  Email: <a href={`mailto:${msg.email}`} className="text-cyan-400 underline">{msg.email}</a> • Discord/WA: {msg.discordOrWhatsapp || 'N/A'}
                                </p>
                              </div>
                              <div className="text-right text-xs text-zinc-400 font-mono">
                                Budget: <strong className="text-emerald-400">{msg.budgetRange}</strong>
                              </div>
                            </div>

                            <p className="text-xs text-zinc-300 mt-3 p-3 rounded-xl bg-black/40 border border-white/5 font-light">
                              "{msg.details}"
                            </p>

                            <div className="mt-3 flex items-center justify-between text-xs">
                              <span className="text-[10px] text-zinc-500">Submitted: {msg.createdAt}</span>
                              <div className="flex items-center gap-2">
                                <button
                                  onClick={() => onUpdateMessageStatus(msg.id, msg.status === 'unread' ? 'read' : 'unread')}
                                  className="px-3 py-1 rounded-lg bg-white/5 text-zinc-300 hover:text-white text-[11px]"
                                >
                                  Mark {msg.status === 'unread' ? 'Read' : 'Unread'}
                                </button>
                                <button
                                  onClick={() => onDeleteMessage(msg.id)}
                                  className="p-1.5 rounded-lg bg-rose-500/10 text-rose-400 hover:bg-rose-500/20"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {/* TAB 6: SITE SETTINGS & SUPABASE INTEGRATION */}
                {activeTab === 'settings' && (
                  <form onSubmit={handleSaveSettingsForm} className="space-y-8 max-w-3xl">
                    
                    {/* Supabase PostgreSQL & Storage Settings */}
                    <div className="p-6 rounded-2xl bg-[#16181D] border border-cyan-500/30 space-y-6">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <Database className="w-6 h-6 text-cyan-400" />
                          <div>
                            <h4 className="font-heading font-bold text-base text-white">Supabase PostgreSQL & Storage Config</h4>
                            <p className="text-xs text-zinc-400">Connect your free Supabase database for persistent remote artwork & image storage.</p>
                          </div>
                        </div>

                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={settingsState.supabaseConfig.isEnabled}
                            onChange={(e) => setSettingsState({
                              ...settingsState,
                              supabaseConfig: { ...settingsState.supabaseConfig, isEnabled: e.target.checked }
                            })}
                            className="w-4 h-4 rounded text-cyan-500 bg-black/40 border-white/20"
                          />
                          <span className="text-xs font-semibold text-cyan-300">Enable Supabase</span>
                        </label>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <label className="text-xs font-heading font-semibold text-zinc-300">Supabase Project URL</label>
                          <input
                            type="text"
                            value={settingsState.supabaseConfig.url}
                            onChange={(e) => setSettingsState({
                              ...settingsState,
                              supabaseConfig: { ...settingsState.supabaseConfig, url: e.target.value }
                            })}
                            placeholder="https://xyz.supabase.co"
                            className="w-full px-3.5 py-2.5 rounded-xl bg-black/40 border border-white/10 text-xs text-white"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="text-xs font-heading font-semibold text-zinc-300">Supabase Anon Key</label>
                          <input
                            type="password"
                            value={settingsState.supabaseConfig.anonKey}
                            onChange={(e) => setSettingsState({
                              ...settingsState,
                              supabaseConfig: { ...settingsState.supabaseConfig, anonKey: e.target.value }
                            })}
                            placeholder="eyJhbGciOi..."
                            className="w-full px-3.5 py-2.5 rounded-xl bg-black/40 border border-white/10 text-xs text-white"
                          />
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-2">
                        <button
                          type="button"
                          onClick={handleTestSupabase}
                          disabled={testingConnection}
                          className="px-4 py-2 rounded-xl text-xs font-semibold bg-white/10 text-cyan-300 hover:bg-white/20 transition-all flex items-center gap-2"
                        >
                          <RefreshCw className={`w-3.5 h-3.5 ${testingConnection ? 'animate-spin' : ''}`} />
                          <span>Test Supabase Connection</span>
                        </button>

                        {supabaseTestResult && (
                          <div className={`text-xs px-3 py-1 rounded-lg font-mono ${supabaseTestResult.success ? 'bg-emerald-500/20 text-emerald-300' : 'bg-rose-500/20 text-rose-300'}`}>
                            {supabaseTestResult.message}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Artist Bio & Commission Status */}
                    <div className="p-6 rounded-2xl bg-[#16181D] border border-white/10 space-y-6">
                      <h4 className="font-heading font-bold text-base text-white">Artist Profile & Status</h4>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <label className="text-xs font-heading font-semibold text-zinc-300">Artist Name</label>
                          <input
                            type="text"
                            value={settingsState.artistName}
                            onChange={(e) => setSettingsState({ ...settingsState, artistName: e.target.value })}
                            className="w-full px-3.5 py-2.5 rounded-xl bg-black/40 border border-white/10 text-xs text-white"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="text-xs font-heading font-semibold text-zinc-300">Commission Status</label>
                          <select
                            value={settingsState.commissionStatus}
                            onChange={(e) => setSettingsState({ ...settingsState, commissionStatus: e.target.value as any })}
                            className="w-full px-3.5 py-2.5 rounded-xl bg-[#090A0C] border border-white/10 text-xs text-white"
                          >
                            <option value="OPEN">COMMISSIONS OPEN</option>
                            <option value="LIMITED">LIMITED SLOTS</option>
                            <option value="CLOSED">COMMISSIONS CLOSED</option>
                          </select>
                        </div>
                      </div>

                      <div className="space-y-1">
                        <label className="text-xs font-heading font-semibold text-zinc-300">Artist Bio</label>
                        <textarea
                          rows={3}
                          value={settingsState.bio}
                          onChange={(e) => setSettingsState({ ...settingsState, bio: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-xl bg-black/40 border border-white/10 text-xs text-white resize-none"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-4 rounded-xl font-heading font-semibold text-xs uppercase tracking-wider bg-gradient-to-r from-cyan-500 to-purple-600 text-white shadow-xl shadow-cyan-500/25 hover:scale-[1.01] transition-all"
                    >
                      Save All Settings
                    </button>
                  </form>
                )}

              </div>
            </div>
          )}

          {/* EDIT ARTWORK MODAL DIALOG */}
          {editingArt && (
            <div className="fixed inset-0 z-60 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
              <div className="bg-[#16181D] border border-white/10 rounded-2xl p-6 w-full max-w-xl space-y-4">
                <h3 className="font-heading font-bold text-lg text-white">Edit Artwork Details</h3>
                <div className="space-y-3">
                  <div>
                    <label className="text-xs font-semibold text-zinc-300">Title</label>
                    <input
                      type="text"
                      value={editingArt.title || ''}
                      onChange={(e) => setEditingArt({ ...editingArt, title: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-zinc-300">Category</label>
                    <select
                      value={editingArt.category || 'Character Design'}
                      onChange={(e) => setEditingArt({ ...editingArt, category: e.target.value as CategoryType })}
                      className="w-full px-3 py-2 rounded-xl bg-[#0E0E10] border border-white/10 text-xs text-white"
                    >
                      {['Character Design', '3D Models', 'Logos', 'PFP', 'YouTube Branding', 'Stream Assets', 'Banners', 'Gaming', 'Illustrations'].map(c => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-zinc-300">Image URL</label>
                    <input
                      type="text"
                      value={editingArt.imageUrl || ''}
                      onChange={(e) => setEditingArt({ ...editingArt, imageUrl: e.target.value, thumbnailUrl: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-zinc-300">Description</label>
                    <textarea
                      rows={3}
                      value={editingArt.description || ''}
                      onChange={(e) => setEditingArt({ ...editingArt, description: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white"
                    />
                  </div>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={editingArt.featured || false}
                      onChange={(e) => setEditingArt({ ...editingArt, featured: e.target.checked })}
                      className="w-4 h-4 rounded text-cyan-500"
                    />
                    <span className="text-xs text-zinc-300 font-semibold">Mark as Featured Artwork on Hero</span>
                  </label>
                </div>
                <div className="flex justify-end gap-2 pt-2">
                  <button onClick={() => setEditingArt(null)} className="px-4 py-2 rounded-xl bg-white/5 text-xs text-zinc-400">Cancel</button>
                  <button
                    onClick={() => {
                      if (editingArt.id && editingArt.title) {
                        onSaveArtwork(editingArt as Artwork);
                        setEditingArt(null);
                      }
                    }}
                    className="px-4 py-2 rounded-xl bg-cyan-500 text-black text-xs font-bold"
                  >
                    Save Artwork
                  </button>
                </div>
              </div>
            </div>
          )}

        </motion.div>
      </div>
    </AnimatePresence>
  );
};
