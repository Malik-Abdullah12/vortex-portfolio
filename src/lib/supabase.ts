/// <reference types="vite/client" />
import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { SupabaseConfig } from '../types';

let supabaseClientInstance: SupabaseClient | null = null;
let currentConfigKey = '';

export function getSupabaseClient(config?: SupabaseConfig): SupabaseClient | null {
  const url = config?.url || import.meta.env.VITE_SUPABASE_URL || '';
  const key = config?.anonKey || import.meta.env.VITE_SUPABASE_ANON_KEY || '';

  if (!url || !key) {
    return null;
  }

  const configKey = `${url}_${key}`;
  if (!supabaseClientInstance || currentConfigKey !== configKey) {
    try {
      supabaseClientInstance = createClient(url, key);
      currentConfigKey = configKey;
    } catch (err) {
      console.warn('Failed to initialize Supabase client:', err);
      return null;
    }
  }

  return supabaseClientInstance;
}

export async function testSupabaseConnection(url: string, key: string): Promise<{ success: boolean; message: string }> {
  if (!url || !key) {
    return { success: false, message: 'Please provide both Supabase URL and Anon Key.' };
  }
  try {
    const tempClient = createClient(url, key);
    const { error } = await tempClient.from('artworks').select('count', { count: 'exact', head: true });
    if (error) {
      // If table doesn't exist yet, it's still connected!
      if (error.code === '42P01' || error.message.includes('relation') || error.message.includes('table')) {
        return { success: true, message: 'Connected to Supabase! (Note: artworks table not found yet, will create or insert as needed).' };
      }
      return { success: false, message: `Supabase error: ${error.message}` };
    }
    return { success: true, message: 'Successfully connected to Supabase database!' };
  } catch (err: any) {
    return { success: false, message: `Connection failed: ${err.message || String(err)}` };
  }
}
