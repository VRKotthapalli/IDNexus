import { createRouteHandlerClient } from '@supabase/auth-helpers-nextjs';
import { cookies } from 'next/headers';
import type { Database } from './types';

/**
 * Creates a Supabase client for use in Next.js Route Handlers (API routes).
 * This helper is used in app/api/.../route.ts files.
 *
 * @example
 * ```tsx
 * import { getSupabaseRouteClient } from '@/lib/supabaseRoute'
 * import { NextResponse } from 'next/server'
 *
 * export async function POST(request: Request) {
 *   const supabase = getSupabaseRouteClient()
 *   const { data: { user } } = await supabase.auth.getUser()
 *   // Handle authenticated request
 * }
 * ```
 */
export const getSupabaseRouteClient = () => {
  const cookieStore = cookies();
  return createRouteHandlerClient<Database>({ cookies: () => cookieStore });
};

