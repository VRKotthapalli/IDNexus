import { getSupabaseRouteClient } from '@/lib/supabaseRoute';
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

/**
 * Auth callback route handler.
 * Handles OAuth redirects and email confirmation links from Supabase.
 * This route is called after successful authentication.
 */
export async function GET(request: NextRequest) {
  const requestUrl = new URL(request.url);
  const code = requestUrl.searchParams.get('code');

  if (code) {
    const supabase = getSupabaseRouteClient();
    await supabase.auth.exchangeCodeForSession(code);
  }

  // Redirect to home page after successful authentication
  // You can customize this to redirect to /dashboard, /admin, etc. based on user role
  return NextResponse.redirect(new URL('/', requestUrl.origin));
}

