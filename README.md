# Vortex Studio - Portfolio & Custom Order Platform

This is a digital art gallery and ordering platform built with React, Vite, and Tailwind CSS.

## 🚀 How to Deploy to Vercel & Supabase

### 1. Export Code & Push to GitHub
- Export this project as a ZIP file or commit directly to a GitHub repository.

### 2. Create a Free Supabase Project & Storage Bucket
1. Visit [supabase.com](https://supabase.com) and create a free project.
2. Go to **Storage** and create a public storage bucket named `artwork-gallery`.
3. Copy your project URL and `anon` public API key.

### 3. Import Repository on Vercel
1. Visit [vercel.com/new](https://vercel.com/new) and import your GitHub repository.
2. Select framework preset **Vite**.
3. Add the following Environment Variables in Vercel project settings:
   - `VITE_SUPABASE_URL` = `https://your-project.supabase.co`
   - `VITE_SUPABASE_ANON_KEY` = `your-anon-key`

### 4. Deploy
Click **Deploy**! Vercel will build your site live with high performance and automatic HTTPS.
