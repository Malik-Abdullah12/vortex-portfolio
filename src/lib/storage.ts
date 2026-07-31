import { 
  Artwork, 
  ServiceItem, 
  Testimonial, 
  PricingPackage, 
  ContactMessage, 
  SiteSettings 
} from '../types';
import { 
  INITIAL_ARTWORKS, 
  INITIAL_SERVICES, 
  INITIAL_TESTIMONIALS, 
  INITIAL_PRICING, 
  INITIAL_SETTINGS 
} from '../data/initialData';
import { getSupabaseClient } from './supabase';

const KEYS = {
  ARTWORKS: 'vortex_artworks_v1',
  SERVICES: 'vortex_services_v1',
  TESTIMONIALS: 'vortex_testimonials_v1',
  PRICING: 'vortex_pricing_v1',
  MESSAGES: 'vortex_messages_v1',
  SETTINGS: 'vortex_settings_v1',
  AUTH: 'vortex_admin_auth_v1',
};

// Local storage helpers
function getLocalItem<T>(key: string, fallback: T): T {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : fallback;
  } catch (err) {
    console.error(`Error reading ${key} from localStorage:`, err);
    return fallback;
  }
}

function setLocalItem<T>(key: string, data: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (err) {
    console.error(`Error writing ${key} to localStorage:`, err);
  }
}

// 1. ARTWORKS STORAGE
export function getArtworks(): Artwork[] {
  return getLocalItem<Artwork[]>(KEYS.ARTWORKS, INITIAL_ARTWORKS);
}

export function saveArtwork(artwork: Artwork): Artwork[] {
  const current = getArtworks();
  const index = current.findIndex(a => a.id === artwork.id);
  let updated: Artwork[];
  if (index >= 0) {
    updated = [...current];
    updated[index] = artwork;
  } else {
    updated = [artwork, ...current];
  }
  setLocalItem(KEYS.ARTWORKS, updated);

  // Sync with Supabase if enabled asynchronously
  const settings = getSiteSettings();
  if (settings.supabaseConfig.isEnabled) {
    const client = getSupabaseClient(settings.supabaseConfig);
    if (client) {
      client.from('artworks').upsert({
        id: artwork.id,
        title: artwork.title,
        description: artwork.description,
        category: artwork.category,
        tags: artwork.tags,
        image_url: artwork.imageUrl,
        thumbnail_url: artwork.thumbnailUrl || artwork.imageUrl,
        featured: artwork.featured,
        software: artwork.software,
        aspect_ratio: artwork.aspectRatio,
        views: artwork.views,
        likes: artwork.likes,
        created_at: artwork.createdAt,
        client: artwork.client,
        year: artwork.year
      }).then(({ error }) => {
        if (error) console.warn('Supabase artwork sync warning:', error.message);
      });
    }
  }

  return updated;
}

export function deleteArtwork(id: string): Artwork[] {
  const current = getArtworks();
  const updated = current.filter(a => a.id !== id);
  setLocalItem(KEYS.ARTWORKS, updated);

  const settings = getSiteSettings();
  if (settings.supabaseConfig.isEnabled) {
    const client = getSupabaseClient(settings.supabaseConfig);
    if (client) {
      client.from('artworks').delete().eq('id', id).then(({ error }) => {
        if (error) console.warn('Supabase delete error:', error.message);
      });
    }
  }

  return updated;
}

export function incrementArtworkStats(id: string, type: 'views' | 'likes'): void {
  const current = getArtworks();
  const updated = current.map(item => {
    if (item.id === id) {
      return {
        ...item,
        [type]: (item[type] || 0) + 1
      };
    }
    return item;
  });
  setLocalItem(KEYS.ARTWORKS, updated);
}

// 2. SERVICES STORAGE
export function getServices(): ServiceItem[] {
  return getLocalItem<ServiceItem[]>(KEYS.SERVICES, INITIAL_SERVICES);
}

export function saveService(service: ServiceItem): ServiceItem[] {
  const current = getServices();
  const idx = current.findIndex(s => s.id === service.id);
  let updated: ServiceItem[];
  if (idx >= 0) {
    updated = [...current];
    updated[idx] = service;
  } else {
    updated = [...current, service];
  }
  setLocalItem(KEYS.SERVICES, updated);
  return updated;
}

export function deleteService(id: string): ServiceItem[] {
  const current = getServices();
  const updated = current.filter(s => s.id !== id);
  setLocalItem(KEYS.SERVICES, updated);
  return updated;
}

// 3. TESTIMONIALS STORAGE
export function getTestimonials(): Testimonial[] {
  return getLocalItem<Testimonial[]>(KEYS.TESTIMONIALS, INITIAL_TESTIMONIALS);
}

export function saveTestimonial(testimonial: Testimonial): Testimonial[] {
  const current = getTestimonials();
  const idx = current.findIndex(t => t.id === testimonial.id);
  let updated: Testimonial[];
  if (idx >= 0) {
    updated = [...current];
    updated[idx] = testimonial;
  } else {
    updated = [testimonial, ...current];
  }
  setLocalItem(KEYS.TESTIMONIALS, updated);
  return updated;
}

export function deleteTestimonial(id: string): Testimonial[] {
  const current = getTestimonials();
  const updated = current.filter(t => t.id !== id);
  setLocalItem(KEYS.TESTIMONIALS, updated);
  return updated;
}

// 4. PRICING STORAGE
export function getPricingPackages(): PricingPackage[] {
  return getLocalItem<PricingPackage[]>(KEYS.PRICING, INITIAL_PRICING);
}

export function savePricingPackage(pkg: PricingPackage): PricingPackage[] {
  const current = getPricingPackages();
  const idx = current.findIndex(p => p.id === pkg.id);
  let updated: PricingPackage[];
  if (idx >= 0) {
    updated = [...current];
    updated[idx] = pkg;
  } else {
    updated = [...current, pkg];
  }
  setLocalItem(KEYS.PRICING, updated);
  return updated;
}

export function deletePricingPackage(id: string): PricingPackage[] {
  const current = getPricingPackages();
  const updated = current.filter(p => p.id !== id);
  setLocalItem(KEYS.PRICING, updated);
  return updated;
}

// 5. CONTACT MESSAGES
export function getContactMessages(): ContactMessage[] {
  return getLocalItem<ContactMessage[]>(KEYS.MESSAGES, []);
}

export function saveContactMessage(msg: ContactMessage): ContactMessage[] {
  const current = getContactMessages();
  const updated = [msg, ...current];
  setLocalItem(KEYS.MESSAGES, updated);
  return updated;
}

export function updateMessageStatus(id: string, status: ContactMessage['status']): ContactMessage[] {
  const current = getContactMessages();
  const updated = current.map(m => m.id === id ? { ...m, status } : m);
  setLocalItem(KEYS.MESSAGES, updated);
  return updated;
}

export function deleteMessage(id: string): ContactMessage[] {
  const current = getContactMessages();
  const updated = current.filter(m => m.id !== id);
  setLocalItem(KEYS.MESSAGES, updated);
  return updated;
}

// 6. SITE SETTINGS
export function getSiteSettings(): SiteSettings {
  return getLocalItem<SiteSettings>(KEYS.SETTINGS, INITIAL_SETTINGS);
}

export function saveSiteSettings(settings: SiteSettings): SiteSettings {
  setLocalItem(KEYS.SETTINGS, settings);
  return settings;
}

// 7. ADMIN AUTH STATE
export function getAdminAuthState(): boolean {
  return getLocalItem<boolean>(KEYS.AUTH, false);
}

export function setAdminAuthState(isLoggedIn: boolean): void {
  setLocalItem(KEYS.AUTH, isLoggedIn);
}

// 8. IMAGE UPLOADER & WEBP OPTIMIZATION HANDLER
export async function processImageUpload(
  file: File, 
  settings: SiteSettings
): Promise<{ imageUrl: string; thumbnailUrl: string }> {
  // If Supabase is enabled, try uploading to Supabase Storage Bucket
  if (settings.supabaseConfig.isEnabled && settings.supabaseConfig.url) {
    const client = getSupabaseClient(settings.supabaseConfig);
    if (client) {
      try {
        const fileExt = file.name.split('.').pop();
        const fileName = `${Date.now()}_${Math.random().toString(36).substring(2, 9)}.${fileExt}`;
        const filePath = `artworks/${fileName}`;

        const { error: uploadErr } = await client.storage
          .from(settings.supabaseConfig.bucketName || 'artwork-gallery')
          .upload(filePath, file, { cacheControl: '3600', upsert: true });

        if (!uploadErr) {
          const { data: publicUrlData } = client.storage
            .from(settings.supabaseConfig.bucketName || 'artwork-gallery')
            .getPublicUrl(filePath);

          if (publicUrlData?.publicUrl) {
            return {
              imageUrl: publicUrlData.publicUrl,
              thumbnailUrl: publicUrlData.publicUrl
            };
          }
        } else {
          console.warn('Supabase upload warning:', uploadErr.message);
        }
      } catch (e) {
        console.warn('Supabase upload exception:', e);
      }
    }
  }

  // Fallback: Convert to optimized WebP Data URL using HTML Canvas
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        // High-res canvas
        const canvas = document.createElement('canvas');
        let width = img.width;
        let height = img.height;
        const maxDim = 1920;
        if (width > maxDim || height > maxDim) {
          if (width > height) {
            height = Math.round((height * maxDim) / width);
            width = maxDim;
          } else {
            width = Math.round((width * maxDim) / height);
            height = maxDim;
          }
        }
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, 0, 0, width, height);
          const webpDataUrl = canvas.toDataURL('image/webp', 0.85);

          // Thumbnail canvas
          const thumbCanvas = document.createElement('canvas');
          let tWidth = img.width;
          let tHeight = img.height;
          const thumbMax = 600;
          if (tWidth > thumbMax || tHeight > thumbMax) {
            if (tWidth > tHeight) {
              tHeight = Math.round((tHeight * thumbMax) / tWidth);
              tWidth = thumbMax;
            } else {
              tWidth = Math.round((tWidth * thumbMax) / tHeight);
              tHeight = thumbMax;
            }
          }
          thumbCanvas.width = tWidth;
          thumbCanvas.height = tHeight;
          const tCtx = thumbCanvas.getContext('2d');
          tCtx?.drawImage(img, 0, 0, tWidth, tHeight);
          const thumbWebpDataUrl = thumbCanvas.toDataURL('image/webp', 0.75);

          resolve({
            imageUrl: webpDataUrl,
            thumbnailUrl: thumbWebpDataUrl
          });
        } else {
          resolve({ imageUrl: e.target?.result as string, thumbnailUrl: e.target?.result as string });
        }
      };
      img.onerror = () => reject(new Error('Failed to load image file for optimization'));
      img.src = e.target?.result as string;
    };
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsDataURL(file);
  });
}
