import { createBrowserClient, createServerClient } from '../lib/supabase';
import type { User, UserInsert } from '../entities/User';
import type { AstroCookies } from 'astro';

export interface SignUpData {
  email: string;
  password: string;
  first_name: string;
  last_name: string;
  country?: string;
}

export interface SignInData {
  email: string;
  password: string;
}

/**
 * Sign up a new user (client-side)
 */
export async function signUp(data: SignUpData) {
  const supabase = createBrowserClient();
  const { email, password, first_name, last_name, country } = data;

  const { data: authData, error: authError } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        first_name,
        last_name,
        country,
      },
    },
  });

  if (authError) {
    throw new Error(authError.message);
  }

  return authData;
}

/**
 * Sign in an existing user (client-side)
 */
export async function signIn(data: SignInData) {
  const supabase = createBrowserClient();
  const { email, password } = data;

  const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (authError) {
    throw new Error(authError.message);
  }

  return authData;
}

/**
 * Sign out the current user (client-side)
 */
export async function signOut() {
  const supabase = createBrowserClient();
  const { error } = await supabase.auth.signOut();
  if (error) {
    throw new Error(error.message);
  }
}

/**
 * Get the current user session (server-side)
 */
export async function getSession(cookies: AstroCookies) {
  const supabase = createServerClient(cookies);
  const { data: { session }, error } = await supabase.auth.getSession();
  if (error) {
    throw new Error(error.message);
  }
  return session;
}

/**
 * Get the current user (server-side)
 */
export async function getCurrentUser(cookies: AstroCookies) {
  const supabase = createServerClient(cookies);
  
  // First try to get the session
  const { data: { session }, error: sessionError } = await supabase.auth.getSession();
  if (sessionError || !session) {
    throw new Error('Auth session missing!');
  }
  
  // Then get the user
  const { data: { user }, error } = await supabase.auth.getUser();
  if (error) {
    throw new Error(error.message);
  }
  return user;
}

/**
 * Get the current user's profile (server-side)
 */
export async function getCurrentUserProfile(cookies: AstroCookies): Promise<User | null> {
  const supabase = createServerClient(cookies);
  const user = await getCurrentUser(cookies);
  if (!user) return null;

  const { data, error } = await supabase
    .from('users')
    .select('*')
    .eq('id', user.id)
    .single();

  if (error) {
    // If profile doesn't exist, return null instead of throwing
    if (error.code === 'PGRST116') {
      console.warn('User profile not found for user:', user.id);
      return null;
    }
    console.error('Error fetching user profile:', error);
    throw new Error(error.message);
  }

  return data as User;
}

/**
 * Update the current user's profile (server-side)
 */
export async function updateUserProfile(cookies: AstroCookies, updates: Partial<UserInsert>) {
  const supabase = createServerClient(cookies);
  const user = await getCurrentUser(cookies);
  if (!user) {
    throw new Error('User not authenticated');
  }

  const { data, error } = await supabase
    .from('users')
    .update(updates)
    .eq('id', user.id)
    .select()
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return data as User;
}

