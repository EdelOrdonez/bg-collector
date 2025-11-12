import { createClient } from '@supabase/supabase-js';
import type { AstroCookies } from 'astro';

// Get environment variables
const supabaseUrl = import.meta.env.SUPABASE_URL;
const supabaseAnonKey = import.meta.env.SUPABASE_ANON_KEY;

// Validate that environment variables are defined
if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error(
    'Missing Supabase environment variables. Please check your .env file'
  );
}

/**
 * Create a Supabase client for server-side usage
 * Use this in Astro pages/components (server-side)
 */
export function createServerClient(cookies: AstroCookies) {
  return createClient(supabaseUrl, supabaseAnonKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false,
      storage: {
        getItem: (key: string) => {
          return cookies.get(key)?.value ?? null;
        },
        setItem: (key: string, value: string) => {
          cookies.set(key, value, {
            path: '/',
            sameSite: 'lax',
            secure: import.meta.env.PROD,
            httpOnly: true,
            maxAge: 60 * 60 * 24 * 365, // 1 year
          });
        },
        removeItem: (key: string) => {
          cookies.delete(key, { path: '/' });
        },
      },
    },
  });
}

/**
 * Create a Supabase client for client-side usage
 * Use this in browser scripts
 */
export function createBrowserClient() {
  return createClient(supabaseUrl, supabaseAnonKey);
}

// Default export for backward compatibility (client-side only)
export const supabase = createBrowserClient();

