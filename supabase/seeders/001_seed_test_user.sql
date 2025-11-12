-- Seed: Create test user
-- This seeder creates a test user for development
-- Run this AFTER migrations have been applied

-- First, create the auth user via Supabase Dashboard:
-- Dashboard → Authentication → Users → Add User
-- Email: test@example.com
-- Password: password123
-- Then run this SQL

DO $$
DECLARE
  user_id uuid;
  user_email text := 'test@example.com';
  user_first_name text := 'John';
  user_last_name text := 'Doe';
  user_country text := 'USA';
BEGIN
  -- Find user by email
  SELECT id INTO user_id 
  FROM auth.users 
  WHERE email = user_email
  LIMIT 1;
  
  IF user_id IS NULL THEN
    RAISE EXCEPTION 'User with email % not found in auth.users. Please create the user first via Dashboard → Authentication → Users → Add User', user_email;
  END IF;
  
  -- Insert or update the profile
  INSERT INTO public.users (id, first_name, last_name, email, country)
  VALUES (user_id, user_first_name, user_last_name, user_email, user_country)
  ON CONFLICT (id) DO UPDATE
  SET 
    first_name = EXCLUDED.first_name,
    last_name = EXCLUDED.last_name,
    email = EXCLUDED.email,
    country = EXCLUDED.country;
    
  RAISE NOTICE '✅ Test user profile created/updated: % (%)', user_email, user_id;
END $$;

