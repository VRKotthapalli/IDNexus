import { getSupabaseRouteClient } from '@/lib/supabaseRoute';
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

/**
 * Sign out route handler.
 * Handles user logout by clearing the Supabase session.
 * Redirects to /login after successful sign out.
 */
export async function POST(request: NextRequest) {
  const supabase = getSupabaseRouteClient();
  await supabase.auth.signOut();

  const requestUrl = new URL(request.url);
  return NextResponse.redirect(new URL('/login', requestUrl.origin), {
    status: 301,
  });
}

