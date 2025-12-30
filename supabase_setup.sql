-- ============================================
-- IDNexus Supabase Database Setup
-- ============================================
-- Run this SQL in your Supabase SQL Editor
-- This creates the profiles table with role-based access control
-- ============================================

-- Step 1: Create enum for user roles
-- This matches your TypeScript UserRole type: 'admin' | 'organization'
CREATE TYPE public.user_role AS ENUM ('admin', 'organization');

-- Step 2: Create the moddatetime extension function (if it doesn't exist)
-- This is used to automatically update the updated_at timestamp
CREATE OR REPLACE FUNCTION public.moddatetime()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Step 3: Create profiles table linked to auth.users
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL,
  full_name TEXT,
  role public.user_role NOT NULL DEFAULT 'organization',
  organization_id UUID, -- Optional: for linking to organizations table later
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Step 4: Create index on role for faster queries (useful for admin dashboards)
CREATE INDEX IF NOT EXISTS idx_profiles_role ON public.profiles(role);

-- Step 5: Create index on email for faster lookups
CREATE INDEX IF NOT EXISTS idx_profiles_email ON public.profiles(email);

-- Step 6: Create trigger to automatically update updated_at
CREATE TRIGGER handle_profiles_updated_at
BEFORE UPDATE ON public.profiles
FOR EACH ROW
EXECUTE FUNCTION public.moddatetime();

-- Step 7: Enable Row Level Security (RLS)
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- Step 8: RLS Policy - Users can view their own profile
CREATE POLICY "Users can select own profile"
ON public.profiles
FOR SELECT
USING (auth.uid() = id);

-- Step 9: RLS Policy - Users can insert their own profile
CREATE POLICY "Users can insert own profile"
ON public.profiles
FOR INSERT
WITH CHECK (auth.uid() = id);

-- Step 10: RLS Policy - Users can update their own profile
CREATE POLICY "Users can update own profile"
ON public.profiles
FOR UPDATE
USING (auth.uid() = id)
WITH CHECK (auth.uid() = id);

-- Step 11: RLS Policy - Admins can view all profiles (optional, for admin dashboard)
-- Uncomment this if you want admins to see all user profiles
/*
CREATE POLICY "Admins can view all profiles"
ON public.profiles
FOR SELECT
USING (
  EXISTS (
    SELECT 1 FROM public.profiles
    WHERE id = auth.uid() AND role = 'admin'
  )
);
*/

-- Step 12: Function to automatically create profile when a new user signs up
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, email, role)
  VALUES (NEW.id, NEW.email, 'organization'); -- Default role is 'organization'
  RETURN NEW;
END;
$$;

-- Step 13: Trigger to call handle_new_user() when a new auth user is created
CREATE TRIGGER on_auth_user_created
AFTER INSERT ON auth.users
FOR EACH ROW
EXECUTE FUNCTION public.handle_new_user();

-- ============================================
-- Verification Queries (optional - run these to verify setup)
-- ============================================

-- Check if table was created
-- SELECT * FROM information_schema.tables WHERE table_name = 'profiles';

-- Check if enum was created
-- SELECT * FROM pg_type WHERE typname = 'user_role';

-- Check RLS policies
-- SELECT * FROM pg_policies WHERE tablename = 'profiles';

-- ============================================
-- Notes:
-- ============================================
-- 1. Default role for new users is 'organization'
-- 2. To create an admin user, manually update the profile after signup:
--    UPDATE public.profiles SET role = 'admin' WHERE email = 'admin@example.com';
-- 3. The admin policy (Step 11) is commented out - uncomment if needed
-- 4. All timestamps are in UTC (TIMESTAMPTZ)
-- ============================================

