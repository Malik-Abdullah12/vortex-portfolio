export type CategoryType = 
  | 'All'
  | 'Character Design'
  | '3D Models'
  | 'Logos'
  | 'PFP'
  | 'YouTube Branding'
  | 'Stream Assets'
  | 'Banners'
  | 'Gaming'
  | 'Illustrations';

export interface Artwork {
  id: string;
  title: string;
  description: string;
  category: CategoryType;
  tags: string[];
  imageUrl: string;
  thumbnailUrl?: string;
  featured: boolean;
  software: string[];
  aspectRatio: 'portrait' | 'landscape' | 'square';
  views: number;
  likes: number;
  createdAt: string;
  client?: string;
  year?: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  category: CategoryType;
  description: string;
  startingPrice: number;
  turnaroundTime: string;
  includes: string[];
  iconName: string;
  popular?: boolean;
}

export interface FeaturedProject {
  id: string;
  title: string;
  subtitle: string;
  category: CategoryType;
  coverImage: string;
  galleryImages: string[];
  clientName: string;
  year: string;
  description: string;
  softwareUsed: string[];
  role: string;
}

export interface Testimonial {
  id: string;
  clientName: string;
  role: string;
  avatarUrl: string;
  content: string;
  rating: number;
  projectType: string;
  date: string;
  platform?: 'Fiverr' | 'Twitter/X' | 'Discord' | 'Direct';
}

export interface PricingPackage {
  id: string;
  title: string;
  subtitle: string;
  price: number;
  popular?: boolean;
  category: CategoryType;
  turnaround: string;
  features: string[];
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  discordOrWhatsapp: string;
  serviceType: CategoryType;
  budgetRange: string;
  deadline: string;
  details: string;
  attachmentUrl?: string;
  status: 'unread' | 'read' | 'replied' | 'archived';
  createdAt: string;
}

export interface SupabaseConfig {
  url: string;
  anonKey: string;
  bucketName: string;
  isEnabled: boolean;
}

export interface SiteSettings {
  artistName: string;
  artistTitle: string;
  bio: string;
  avatarUrl: string;
  heroImage: string;
  commissionStatus: 'OPEN' | 'LIMITED' | 'CLOSED';
  slotsRemaining: number;
  socials: {
    email: string;
    whatsapp: string;
    discord: string;
    twitter: string;
    artstation: string;
    behance: string;
    youtube: string;
    instagram: string;
  };
  supabaseConfig: SupabaseConfig;
  adminPasswordHash: string;
}

export interface QuoteCalculation {
  serviceType: CategoryType;
  complexity: 'Standard' | 'Detailed' | 'Ultra High-End';
  usage: 'Personal' | 'Commercial (Monetized)' | 'Exclusive Enterprise';
  deliverySpeed: 'Standard' | 'Express (7 Days)' | 'Rush (3 Days)';
  additionalAssets: string[];
}
