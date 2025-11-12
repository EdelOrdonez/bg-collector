import type { APIRoute } from 'astro';
import { createServerClient } from '../../lib/supabase';

// This endpoint must run on the server
export const prerender = false;

export const POST: APIRoute = async ({ cookies, redirect }) => {
  try {
    const supabase = createServerClient(cookies);
    await supabase.auth.signOut();
    
    // Clear cookies
    cookies.delete('sb-access-token', { path: '/' });
    cookies.delete('sb-refresh-token', { path: '/' });
    
    return redirect('/', 302);
  } catch (error) {
    // Even if there's an error, redirect to home
    return redirect('/', 302);
  }
};

