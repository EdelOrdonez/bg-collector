import { createClient } from '@supabase/supabase-js';
import type { AstroCookies } from 'astro';

// Get environment variables
// For client-side, use PUBLIC_ prefix
// For server-side, both work but PUBLIC_ is preferred for consistency
const supabaseUrl = import.meta.env.PUBLIC_SUPABASE_URL || import.meta.env.SUPABASE_URL;
const supabaseAnonKey = import.meta.env.PUBLIC_SUPABASE_ANON_KEY || import.meta.env.SUPABASE_ANON_KEY;

// Validate that environment variables are defined
// Only validate on server-side or when actually creating a client
function validateEnv() {
  if (!supabaseUrl || !supabaseAnonKey) {
    const isClient = typeof window !== 'undefined';
    const envHint = isClient 
      ? 'PUBLIC_SUPABASE_URL and PUBLIC_SUPABASE_ANON_KEY'
      : 'SUPABASE_URL and SUPABASE_ANON_KEY (or PUBLIC_ prefixed versions)';
    
    throw new Error(
      `Missing Supabase environment variables. Please check your .env file. Required: ${envHint}`
    );
  }
}

/**
 * Create a Supabase client for server-side usage
 * Use this in Astro pages/components (server-side)
 */
export function createServerClient(cookies: AstroCookies) {
  validateEnv();
  
  // Extract project ref from URL to build cookie names
  const projectRef = supabaseUrl!.match(/https?:\/\/([^.]+)\.supabase\.co/)?.[1] || 'default';
  const authCookieName = `sb-${projectRef}-auth-token`;
  
  return createClient(supabaseUrl!, supabaseAnonKey!, {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: false,
      storage: {
        getItem: (key: string) => {
          // Supabase uses a specific key format for auth tokens
          if (key.includes('auth-token')) {
            return cookies.get(authCookieName)?.value ?? null;
          }
          return cookies.get(key)?.value ?? null;
        },
        setItem: (key: string, value: string) => {
          // Supabase uses a specific key format for auth tokens
          const cookieName = key.includes('auth-token') ? authCookieName : key;
          cookies.set(cookieName, value, {
            path: '/',
            sameSite: 'lax',
            secure: import.meta.env.PROD,
            httpOnly: true,
            maxAge: 60 * 60 * 24 * 365, // 1 year
          });
        },
        removeItem: (key: string) => {
          const cookieName = key.includes('auth-token') ? authCookieName : key;
          cookies.delete(cookieName, { path: '/' });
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
  validateEnv();
  return createClient(supabaseUrl!, supabaseAnonKey!);
}

// Default export for backward compatibility (client-side only)
// Only create if we're in a browser environment and have the required env vars
export const supabase = typeof window !== 'undefined' 
  ? (() => {
      try {
        validateEnv();
        return createBrowserClient();
      } catch (e) {
        console.warn('Supabase client not available:', e);
        return null;
      }
    })()
  : null;

