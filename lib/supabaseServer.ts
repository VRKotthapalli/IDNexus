import { createServerComponentClient } from '@supabase/auth-helpers-nextjs';
import { cookies } from 'next/headers';
import type { Database } from './types';

/**
 * Creates a Supabase client for use in Server Components.
 * This helper reads cookies to get the authenticated user session.
 *
 * @example
 * ```tsx
 * import { getSupabaseServerClient } from '@/lib/supabaseServer'
 *
 * export default async function Page() {
 *   const supabase = getSupabaseServerClient()
 *   const { data: { user } } = await supabase.auth.getUser()
 *   // Use user data
 * }
 * ```
 */
export const getSupabaseServerClient = () => {
  const cookieStore = cookies();
  return createServerComponentClient<Database>({ cookies: () => cookieStore });
};
