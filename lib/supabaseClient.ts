'use client';

import { createClientComponentClient } from '@supabase/auth-helpers-nextjs';
import type { Database } from './types';

/**
 * Creates a Supabase client for use in Client Components.
 * This helper uses cookie-based authentication and should be used
 * in components marked with 'use client'.
 *
 * @example
 * ```tsx
 * 'use client'
 * import { createSupabaseBrowserClient } from '@/lib/supabaseClient'
 *
 * export function LoginForm() {
 *   const supabase = createSupabaseBrowserClient()
 *   // Use supabase.auth.signInWithPassword(), etc.
 * }
 * ```
 */
export const createSupabaseBrowserClient = () => {
  return createClientComponentClient<Database>();
};
