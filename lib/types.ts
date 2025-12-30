export type UserRole = 'admin' | 'organization';

export interface User {
  id: string;
  email: string;
  role: UserRole;
  name?: string;
}

/**
 * Database type placeholder for Supabase.
 * Replace this with your actual database types generated from Supabase.
 * You can generate types using: npx supabase gen types typescript --project-id YOUR_PROJECT_ID
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type Database = any;

