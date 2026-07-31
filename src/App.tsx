import React, { useState, useEffect } from 'react';
import { 
  Artwork, 
  ServiceItem, 
  Testimonial, 
  PricingPackage, 
  ContactMessage, 
  SiteSettings, 
  CategoryType,
  QuoteCalculation
} from './types';
import { 
  getArtworks, 
  saveArtwork, 
  deleteArtwork, 
  incrementArtworkStats,
  getServices, 
  saveService, 
  deleteService,
  getTestimonials, 
  saveTestimonial, 
  deleteTestimonial,
  getPricingPackages, 
  savePricingPackage, 
  deletePricingPackage,
  getContactMessages, 
  saveContactMessage, 
  updateMessageStatus, 
  deleteMessage,
  getSiteSettings, 
  saveSiteSettings,
  getAdminAuthState,
  setAdminAuthState
} from './lib/storage';

import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Gallery } from './components/Gallery';
import { LightboxModal } from './components/LightboxModal';
import { FeaturedProjects } from './components/FeaturedProjects';
import { PricingSection } from './components/PricingSection';
import { ContactSection } from './components/ContactSection';
import { AdminDashboard } from './components/AdminDashboard';
import { Footer } from './components/Footer';

export default function App() {
  // Application Data States
  const [artworks, setArtworks] = useState<Artwork[]>([]);
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [pricing, setPricing] = useState<PricingPackage[]>([]);
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [settings, setSettings] = useState<SiteSettings>(getSiteSettings());
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState<boolean>(getAdminAuthState());

  // UI Interactive States
  const [activeCategory, setActiveCategory] = useState<CategoryType>('All');
  const [selectedArtForLightbox, setSelectedArtForLightbox] = useState<Artwork | null>(null);
  const [isAdminModalOpen, setIsAdminModalOpen] = useState<boolean>(false);

  // Form Pre-fill States
  const [prefilledCategory, setPrefilledCategory] = useState<CategoryType | undefined>(undefined);
  const [prefilledBudget, setPrefilledBudget] = useState<string | undefined>(undefined);
  const [prefilledDetails, setPrefilledDetails] = useState<string | undefined>(undefined);

  // Load initial storage data on mount
  useEffect(() => {
    setArtworks(getArtworks());
    setServices(getServices());
    setTestimonials(getTestimonials());
    setPricing(getPricingPackages());
    setMessages(getContactMessages());
    setSettings(getSiteSettings());
  }, []);

  // Featured Hero Artwork (or fallback to first item)
  const featuredArt = artworks.find(a => a.featured) || artworks[0];

  // 1. Lightbox Trigger & Stats increment
  const handleOpenLightbox = (art: Artwork) => {
    setSelectedArtForLightbox(art);
    incrementArtworkStats(art.id, 'views');
    setArtworks(getArtworks());
  };

  const handleLikeArt = (artId: string) => {
    incrementArtworkStats(artId, 'likes');
    setArtworks(getArtworks());
  };

  // 2. Select Service & Scroll to Contact Form
  const handleSelectService = (srv: ServiceItem) => {
    setPrefilledCategory(srv.category);
    setPrefilledBudget(`Starting from $${srv.startingPrice}`);
    setPrefilledDetails(`Inquiry regarding service: "${srv.title}". Estimated turnaround target: ${srv.turnaroundTime}. Includes: ${srv.includes.join(', ')}.`);
    
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // 3. Select Package & Scroll to Contact Form
  const handleSelectPackage = (pkg: PricingPackage) => {
    setPrefilledCategory(pkg.category);
    setPrefilledBudget(`$${pkg.price} Flat Rate Package`);
    setPrefilledDetails(`Ordering Package: "${pkg.title}". Delivery estimate: ${pkg.turnaround}. Features: ${pkg.features.join(', ')}.`);
    
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // 4. Custom Quote Estimator Calculation Result Apply
  const handleApplyCustomQuote = (quote: QuoteCalculation, estimatedPrice: number) => {
    setPrefilledCategory(quote.serviceType);
    setPrefilledBudget(`$${estimatedPrice} USD (Estimated Custom Quote)`);
    setPrefilledDetails(
      `Custom Commission Configuration:\n- Category: ${quote.serviceType}\n- Detail Complexity: ${quote.complexity}\n- License & Usage: ${quote.usage}\n- Add-ons: ${quote.additionalAssets.length > 0 ? quote.additionalAssets.join(', ') : 'None'}`
    );

    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // 5. Lightbox "Order Similar Artwork" Shortcut
  const handleOrderSimilarArt = (art: Artwork) => {
    setPrefilledCategory(art.category);
    setPrefilledBudget(`Similar to "${art.title}" ($${art.category === '3D Models' ? 350 : 200})`);
    setPrefilledDetails(`I want a custom commission similar to your artwork: "${art.title}" (Category: ${art.category}).\nSoftware reference: ${art.software.join(', ')}.`);

    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // 6. Admin Authentication & Handlers
  const handleAdminLogin = (pass: string): boolean => {
    if (pass === (settings.adminPasswordHash || 'admin123')) {
      setIsAdminLoggedIn(true);
      setAdminAuthState(true);
      return true;
    }
    return false;
  };

  const handleAdminLogout = () => {
    setIsAdminLoggedIn(false);
    setAdminAuthState(false);
  };

  const handleSaveArtworkHandler = (art: Artwork) => {
    const updated = saveArtwork(art);
    setArtworks(updated);
  };

  const handleDeleteArtworkHandler = (id: string) => {
    const updated = deleteArtwork(id);
    setArtworks(updated);
  };

  const handleSaveServiceHandler = (srv: ServiceItem) => {
    const updated = saveService(srv);
    setServices(updated);
  };

  const handleDeleteServiceHandler = (id: string) => {
    const updated = deleteService(id);
    setServices(updated);
  };

  const handleSaveTestimonialHandler = (t: Testimonial) => {
    const updated = saveTestimonial(t);
    setTestimonials(updated);
  };

  const handleDeleteTestimonialHandler = (id: string) => {
    const updated = deleteTestimonial(id);
    setTestimonials(updated);
  };

  const handleSavePricingHandler = (pkg: PricingPackage) => {
    const updated = savePricingPackage(pkg);
    setPricing(updated);
  };

  const handleDeletePricingHandler = (id: string) => {
    const updated = deletePricingPackage(id);
    setPricing(updated);
  };

  const handleSubmitContactMessageHandler = (msg: ContactMessage) => {
    const updated = saveContactMessage(msg);
    setMessages(updated);
  };

  const handleUpdateMessageStatusHandler = (id: string, status: ContactMessage['status']) => {
    const updated = updateMessageStatus(id, status);
    setMessages(updated);
  };

  const handleDeleteMessageHandler = (id: string) => {
    const updated = deleteMessage(id);
    setMessages(updated);
  };

  const handleSaveSettingsHandler = (st: SiteSettings) => {
    const updated = saveSiteSettings(st);
    setSettings(updated);
  };

  return (
    <div className="min-h-screen bg-[#0E0E10] text-zinc-100 selection:bg-cyan-500/30 selection:text-cyan-300 font-sans">
      
      {/* 1. Header Navigation Bar */}
      <Navbar
        settings={settings}
        onOpenAdmin={() => setIsAdminModalOpen(true)}
        onOpenQuote={() => {
          const pricingEl = document.getElementById('pricing');
          if (pricingEl) pricingEl.scrollIntoView({ behavior: 'smooth' });
        }}
        isAdminLoggedIn={isAdminLoggedIn}
      />

      {/* 2. Hero Section */}
      <Hero
        settings={settings}
        featuredArt={featuredArt}
        onViewGallery={() => {
          const galEl = document.getElementById('gallery');
          if (galEl) galEl.scrollIntoView({ behavior: 'smooth' });
        }}
        onStartCommission={() => {
          const contactEl = document.getElementById('contact');
          if (contactEl) contactEl.scrollIntoView({ behavior: 'smooth' });
        }}
        onOpenArtLightbox={handleOpenLightbox}
      />

      {/* 3. Masonry Artwork Gallery with Filters */}
      <Gallery
        artworks={artworks}
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
        onOpenLightbox={handleOpenLightbox}
        onLikeArt={handleLikeArt}
      />

      {/* 4. Featured Project Spotlight Case Studies */}
      <FeaturedProjects />

      {/* 5. Pricing Tiers & Interactive Custom Quote Estimator */}
      <PricingSection
        packages={pricing}
        onSelectPackage={handleSelectPackage}
        onApplyCustomQuote={handleApplyCustomQuote}
      />

      {/* 6. Contact & Order Brief Form */}
      <ContactSection
        settings={settings}
        prefilledCategory={prefilledCategory}
        prefilledBudget={prefilledBudget}
        prefilledDetails={prefilledDetails}
        onSubmitMessage={handleSubmitContactMessageHandler}
      />

      {/* 7. Footer */}
      <Footer
        settings={settings}
        onOpenAdmin={() => setIsAdminModalOpen(true)}
      />

      {/* 8. Lightbox Fullscreen Modal */}
      <LightboxModal
        art={selectedArtForLightbox}
        artworks={artworks}
        onClose={() => setSelectedArtForLightbox(null)}
        onNavigate={(newArt) => handleOpenLightbox(newArt)}
        onLike={handleLikeArt}
        onRequestCommissionForArt={handleOrderSimilarArt}
      />

      {/* 9. Admin Studio CMS Modal */}
      <AdminDashboard
        isOpen={isAdminModalOpen}
        onClose={() => setIsAdminModalOpen(false)}
        artworks={artworks}
        services={services}
        testimonials={testimonials}
        pricing={pricing}
        messages={messages}
        settings={settings}
        isAdminLoggedIn={isAdminLoggedIn}
        onLogin={handleAdminLogin}
        onLogout={handleAdminLogout}
        onSaveArtwork={handleSaveArtworkHandler}
        onDeleteArtwork={handleDeleteArtworkHandler}
        onSaveService={handleSaveServiceHandler}
        onDeleteService={handleDeleteServiceHandler}
        onSaveTestimonial={handleSaveTestimonialHandler}
        onDeleteTestimonial={handleDeleteTestimonialHandler}
        onSavePricing={handleSavePricingHandler}
        onDeletePricing={handleDeletePricingHandler}
        onUpdateMessageStatus={handleUpdateMessageStatusHandler}
        onDeleteMessage={handleDeleteMessageHandler}
        onSaveSettings={handleSaveSettingsHandler}
      />
    </div>
  );
}
