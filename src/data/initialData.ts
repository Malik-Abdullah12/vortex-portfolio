import { Artwork, ServiceItem, FeaturedProject, Testimonial, PricingPackage, SiteSettings } from '../types';

export const INITIAL_ARTWORKS: Artwork[] = [
  {
    id: 'art-1',
    title: 'CYBER-VALKYRIE // 01',
    description: 'High-poly futuristic character design created for a cyberpunk RPG title. Features custom glowing armor detailing, volumetric shaders, and modular weapons.',
    category: '3D Models',
    tags: ['Cyberpunk', '3D Model', 'Character Design', 'Unreal Engine', 'ZBrush'],
    imageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1600&auto=format&fit=crop',
    thumbnailUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=600&auto=format&fit=crop',
    featured: true,
    software: ['Blender 4.2', 'ZBrush 2024', 'Substance Painter', 'Unreal Engine 5.4'],
    aspectRatio: 'portrait',
    views: 14250,
    likes: 2180,
    createdAt: '2026-06-15',
    client: 'Neoniq Games',
    year: '2026'
  },
  {
    id: 'art-2',
    title: 'AURA OF CHRONOS',
    description: 'Full-body digital character illustration created for an album cover and Twitch streaming visual identity kit.',
    category: 'Character Design',
    tags: ['Character Design', 'Fantasy', 'Illustration', 'VFX', 'Twitch'],
    imageUrl: 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?q=80&w=1600&auto=format&fit=crop',
    thumbnailUrl: 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?q=80&w=600&auto=format&fit=crop',
    featured: true,
    software: ['Photoshop CC', 'Procreate', 'Wacom Cintiq Pro'],
    aspectRatio: 'landscape',
    views: 9800,
    likes: 1430,
    createdAt: '2026-05-20',
    client: 'KAIROS VTuber',
    year: '2026'
  },
  {
    id: 'art-3',
    title: 'PHANTOM SQUAD // LOGO EMBLEM',
    description: 'Minimalist luxury esports team emblem designed for high-resolution print, merchandise, and dynamic broadcast overlays.',
    category: 'Logos',
    tags: ['Esports', 'Logo Design', 'Vector', 'Branding', 'Minimalist'],
    imageUrl: 'https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?q=80&w=1600&auto=format&fit=crop',
    thumbnailUrl: 'https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?q=80&w=600&auto=format&fit=crop',
    featured: true,
    software: ['Adobe Illustrator', 'Photoshop CC'],
    aspectRatio: 'square',
    views: 18400,
    likes: 3100,
    createdAt: '2026-04-10',
    client: 'Phantom Esports',
    year: '2026'
  },
  {
    id: 'art-4',
    title: 'NEON DRIFT // YOUTUBE CHANNEL HEADER',
    description: 'Ultra-wide 4K banner for a top gaming channel with custom 3D typography, particle effects, and channel mascot.',
    category: 'YouTube Branding',
    tags: ['YouTube Banner', 'Branding', 'Synthwave', '3D Text'],
    imageUrl: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=1600&auto=format&fit=crop',
    thumbnailUrl: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=600&auto=format&fit=crop',
    featured: true,
    software: ['Cinema 4D', 'Octane Render', 'Photoshop CC'],
    aspectRatio: 'landscape',
    views: 22100,
    likes: 4120,
    createdAt: '2026-03-01',
    client: 'ViperDrift YouTube (1.8M Subs)',
    year: '2026'
  },
  {
    id: 'art-5',
    title: 'SOLARIS VTUBER PFP & AVATAR',
    description: 'Vibrant custom avatar and profile picture with expressive lighting and signature cosmic accessories.',
    category: 'PFP',
    tags: ['Avatar', 'PFP', 'VTuber', 'Anime', 'Character Art'],
    imageUrl: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?q=80&w=1600&auto=format&fit=crop',
    thumbnailUrl: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?q=80&w=600&auto=format&fit=crop',
    featured: false,
    software: ['Clip Studio Paint EX', 'Photoshop CC'],
    aspectRatio: 'square',
    views: 11200,
    likes: 1950,
    createdAt: '2026-02-18',
    client: 'SolarisLive',
    year: '2026'
  },
  {
    id: 'art-6',
    title: 'VOID REAPER // GAMING CHARACTER CONCEPT',
    description: 'Dark fantasy warrior concept sheet detailing armor breakdown, weapons, and special ability visual effects.',
    category: 'Gaming',
    tags: ['Concept Art', 'Dark Fantasy', 'Weapon Design', 'Gaming'],
    imageUrl: 'https://images.unsplash.com/photo-1563089145-599997674d42?q=80&w=1600&auto=format&fit=crop',
    thumbnailUrl: 'https://images.unsplash.com/photo-1563089145-599997674d42?q=80&w=600&auto=format&fit=crop',
    featured: true,
    software: ['Photoshop CC', 'ZBrush', 'KeyShot'],
    aspectRatio: 'portrait',
    views: 15900,
    likes: 2780,
    createdAt: '2026-01-25',
    client: 'ShadowRealm Studios',
    year: '2026'
  },
  {
    id: 'art-7',
    title: 'OBSIDIAN STREAM OVERLAY PACKAGE',
    description: 'Animated stream package for OBS featuring webcam frames, starting soon screens, chat box overlay, and alert popups.',
    category: 'Stream Assets',
    tags: ['Stream Overlay', 'Twitch', 'OBS', 'Animation', 'UI Design'],
    imageUrl: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?q=80&w=1600&auto=format&fit=crop',
    thumbnailUrl: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?q=80&w=600&auto=format&fit=crop',
    featured: false,
    software: ['After Effects 2024', 'Illustrator', 'Lottie'],
    aspectRatio: 'landscape',
    views: 8400,
    likes: 1220,
    createdAt: '2025-12-10',
    client: 'NexusGamer',
    year: '2025'
  },
  {
    id: 'art-8',
    title: 'MECHA DRAGON // 3D SCULPT',
    description: 'High-detail organic-mecha creature sculpt designed for 3D printing and cinematic trailer rendering.',
    category: '3D Models',
    tags: ['3D Sculpt', 'ZBrush', 'Creature Design', 'Mecha'],
    imageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1600&auto=format&fit=crop',
    thumbnailUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=600&auto=format&fit=crop',
    featured: false,
    software: ['ZBrush', 'Blender', 'Marmoset Toolbag'],
    aspectRatio: 'portrait',
    views: 13400,
    likes: 2410,
    createdAt: '2025-11-04',
    client: 'Personal Project',
    year: '2025'
  },
  {
    id: 'art-9',
    title: 'CELESTIAL GODDESS // DIGITAL PAINTING',
    description: 'Intricate digital illustration with golden rim lighting, ethereal clouds, and hand-drawn patterns.',
    category: 'Illustrations',
    tags: ['Illustration', 'Digital Art', 'Ethereal', 'Gold', 'Portrait'],
    imageUrl: 'https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?q=80&w=1600&auto=format&fit=crop',
    thumbnailUrl: 'https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?q=80&w=600&auto=format&fit=crop',
    featured: true,
    software: ['Photoshop CC', 'Corel Painter'],
    aspectRatio: 'portrait',
    views: 19800,
    likes: 3890,
    createdAt: '2025-10-15',
    client: 'ArtStation Spotlight',
    year: '2025'
  },
  {
    id: 'art-10',
    title: 'TITAN RULER // TWITCH BANNER & OFFLINE SCREEN',
    description: 'Custom offline banner and social media card deck for professional esports casters.',
    category: 'Banners',
    tags: ['Banner', 'Twitch', 'Social Media', 'Esports'],
    imageUrl: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=1600&auto=format&fit=crop',
    thumbnailUrl: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=600&auto=format&fit=crop',
    featured: false,
    software: ['Photoshop CC', 'Illustrator'],
    aspectRatio: 'landscape',
    views: 7900,
    likes: 980,
    createdAt: '2025-09-28',
    client: 'Titan Gaming',
    year: '2025'
  }
];

export const INITIAL_SERVICES: ServiceItem[] = [
  {
    id: 'srv-1',
    title: '3D Character & Model Design',
    category: '3D Models',
    description: 'High-detail 3D character modeling, texturing, rigging, and rendering for games, cinematics, and VTuber avatars.',
    startingPrice: 350,
    turnaroundTime: '7 - 14 Days',
    includes: [
      'High & Low Poly Models (FBX, OBJ, Blend)',
      '4K PBR Textures (Albedo, Normal, Roughness, Metallic)',
      'Basic Rigging & Pose Presets',
      '3 High-Resolution Studio Renders',
      'Full Commercial Rights'
    ],
    iconName: 'Box',
    popular: true
  },
  {
    id: 'srv-2',
    title: 'Custom Character Design & Illustration',
    category: 'Character Design',
    description: 'Full-body character illustration with turnarounds, color variants, and weapon/accessory callouts.',
    startingPrice: 180,
    turnaroundTime: '5 - 7 Days',
    includes: [
      'Detailed Character Sheet (Front, Back, Expressions)',
      'Full Color + Shading + Vibe Lighting',
      '8K Resolution Source File (PSD + PNG)',
      '3 Revision Rounds Included',
      'Commercial License Included'
    ],
    iconName: 'UserCheck',
    popular: true
  },
  {
    id: 'srv-3',
    title: 'Esports & Gaming Mascot Logos',
    category: 'Logos',
    description: 'Bold, vector-sharp mascot logos and emblem designs for gaming orgs, streamers, and content creators.',
    startingPrice: 150,
    turnaroundTime: '3 - 5 Days',
    includes: [
      'Vector Master Files (AI, SVG, EPS, High-Res PNG)',
      'Transparent Backgrounds + Watermark Variants',
      '3 Initial Concept Sketches',
      'Social Media Avatar & Header Adaptations',
      'Full Copyright Transfer'
    ],
    iconName: 'Shield',
    popular: false
  },
  {
    id: 'srv-4',
    title: 'YouTube & Twitch Complete Branding Kit',
    category: 'YouTube Branding',
    description: 'Complete visual identity transformation for streamers and YouTubers including header, overlays, alerts, and thumbnails.',
    startingPrice: 280,
    turnaroundTime: '5 - 10 Days',
    includes: [
      'YouTube Banner + Avatar + Watermark',
      'Twitch Overlay Kit (Webcam, Stinger, Chat Box)',
      '3 Custom Editable Thumbnail Templates (PSD)',
      'Social Media Banner Suite (X, Instagram, Discord)',
      'Brand Style Guide & Font Package'
    ],
    iconName: 'Youtube',
    popular: true
  },
  {
    id: 'srv-5',
    title: 'Custom Avatar / PFP Illustrations',
    category: 'PFP',
    description: 'Distinctive, eye-catching profile pictures for Discord, Twitter/X, YouTube, and Steam.',
    startingPrice: 75,
    turnaroundTime: '2 - 4 Days',
    includes: [
      'High-Impact Portrait Headshot / Bust',
      'Dynamic Lighting & Signature Background Glow',
      'Multiple Aspect Ratios (Square, Circle Mask)',
      '2 Revision Rounds',
      'Express Delivery Available'
    ],
    iconName: 'Sparkles',
    popular: false
  },
  {
    id: 'srv-6',
    title: 'Full Scene Digital Illustration',
    category: 'Illustrations',
    description: 'Cinematic key art, book covers, album art, and fantasy environment illustrations with intense depth.',
    startingPrice: 260,
    turnaroundTime: '7 - 12 Days',
    includes: [
      'Rich Complex Scene with Multi-character Composition',
      'Cinematic Atmospheric Lighting & Particle Effects',
      'Print-Ready 300 DPI CMYK/RGB Files',
      'Layered PSD File',
      'Commercial Usage Included'
    ],
    iconName: 'Palette',
    popular: false
  }
];

export const INITIAL_FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: 'fp-1',
    title: 'NEON PROTOCOL // 3D GAME ASSETS',
    subtitle: 'Full Character & Environment Suite for Cyberpunk Indie Title',
    category: '3D Models',
    coverImage: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1600&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1563089145-599997674d42?q=80&w=1600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?q=80&w=1600&auto=format&fit=crop'
    ],
    clientName: 'Neoniq Interactive',
    year: '2026',
    description: 'Designed 6 playables characters, weapon blueprints, and procedural sci-fi environment props optimized for Unreal Engine 5 nanite & lumen pipelines.',
    softwareUsed: ['Blender', 'ZBrush', 'Substance 3D Painter', 'Unreal Engine 5'],
    role: 'Lead 3D Character Artist & Concept Designer'
  },
  {
    id: 'fp-2',
    title: 'VALKYRIE REBIRTH // 2.5M YOUTUBE REBRAND',
    subtitle: 'End-to-End Channel Identity & Motion Graphics',
    category: 'YouTube Branding',
    coverImage: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=1600&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=1600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?q=80&w=1600&auto=format&fit=crop'
    ],
    clientName: 'Valkyrie Gaming',
    year: '2026',
    description: 'Revamped channel identity for a leading gaming creator, driving a +45% increase in click-through rate across new series uploads.',
    softwareUsed: ['Cinema 4D', 'After Effects', 'Photoshop'],
    role: 'Creative Director & Brand Designer'
  }
];

export const INITIAL_TESTIMONIALS: Testimonial[] = [
  {
    id: 't-1',
    clientName: 'KAIROS',
    role: 'VTuber & Twitch Ambassador (500k Followers)',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=300&auto=format&fit=crop',
    content: 'Working with VORTEX was the best investment for my channel launch. The 3D model turnaround and character details exceeded every expectation! The speed and communication were 10/10.',
    rating: 5,
    projectType: '3D VTuber Avatar & Overlay Suite',
    date: 'July 2026',
    platform: 'Direct'
  },
  {
    id: 't-2',
    clientName: 'Alex Mercer',
    role: 'Lead Developer at ShadowRealm Studios',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=300&auto=format&fit=crop',
    content: 'Delivered game-ready 3D characters clean of topology errors, beautifully textured, and fully rigged. Saved our studio weeks of dev time. Will be booking again for expansion DLC!',
    rating: 5,
    projectType: '3D Game Character Modeling',
    date: 'June 2026',
    platform: 'Direct'
  },
  {
    id: 't-3',
    clientName: 'ViperDrift',
    role: 'YouTube Creator (1.8M Subscribers)',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=300&auto=format&fit=crop',
    content: 'The YouTube banner and custom mascot logo brought a luxury level of polish to my channel. Viewer engagement went through the roof immediately after the rebrand!',
    rating: 5,
    projectType: 'YouTube Branding & Mascot',
    date: 'May 2026',
    platform: 'Twitter/X'
  }
];

export const INITIAL_PRICING: PricingPackage[] = [
  {
    id: 'p-1',
    title: 'Starter Avatar & PFP',
    subtitle: 'Ideal for streamers, creators & gamers wanting a standout profile',
    price: 99,
    category: 'PFP',
    turnaround: '3 Days',
    features: [
      'High-Impact Custom Portrait Artwork',
      '2 Color Scheme Variations',
      '4K Source Files (PNG, JPG, Transparent)',
      'Social Media Sizing Presets (Discord, X, Twitch)',
      '2 Revisions Included'
    ]
  },
  {
    id: 'p-2',
    title: 'Pro Creator & Streaming Kit',
    subtitle: 'The ultimate package for serious YouTube & Twitch creators',
    price: 299,
    popular: true,
    category: 'YouTube Branding',
    turnaround: '5-7 Days',
    features: [
      'Complete YouTube Banner & Avatar Set',
      'Twitch / OBS Animated Overlay Suite',
      'Custom Mascot / Emblem Logo Design',
      '3 Editable Video Thumbnail PSD Templates',
      'Full Commercial License',
      'Priority Discord Support'
    ]
  },
  {
    id: 'p-3',
    title: 'Elite 3D Character Studio',
    subtitle: 'High-end 3D modeling for games, cinematics & VTubers',
    price: 499,
    category: '3D Models',
    turnaround: '10-14 Days',
    features: [
      'Custom High-Poly 3D Sculpt + Rigged Model',
      '4K PBR Textures (Substance Painter)',
      '5 High-Resolution Studio Renders',
      'FBX, OBJ, Blend & VRM Formats',
      'Commercial Rights Included',
      'Unlimited Revisions on Draft Stage'
    ]
  }
];

export const INITIAL_SETTINGS: SiteSettings = {
  artistName: 'VORTEX',
  artistTitle: 'Senior 3D Artist, Concept Designer & Digital Illustrator',
  bio: 'Crafting high-octane 3D characters, futuristic concept art, streamer branding, and luxury digital assets for top-tier creators, indie studios, and global esports orgs since 2019.',
  avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop',
  heroImage: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1600&auto=format&fit=crop',
  commissionStatus: 'OPEN',
  slotsRemaining: 3,
  socials: {
    email: 'commissions@vortexart.studio',
    whatsapp: '+1 (555) 890-4421',
    discord: 'VortexStudio#0001',
    twitter: 'https://twitter.com/vortex_digital_art',
    artstation: 'https://artstation.com/vortex_studio',
    behance: 'https://behance.net/vortex_studio',
    youtube: 'https://youtube.com/@vortex_studio',
    instagram: 'https://instagram.com/vortex_digital_art'
  },
  supabaseConfig: {
    url: '',
    anonKey: '',
    bucketName: 'artwork-gallery',
    isEnabled: false
  },
  adminPasswordHash: 'admin123' // default admin PIN/pass
};
