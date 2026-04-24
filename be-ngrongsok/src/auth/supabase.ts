import { createClient, SupabaseClient } from '@supabase/supabase-js';

/**
 * Supabase client with service role key
 * Used for server-side operations that require elevated privileges
 * such as verifying JWT tokens and bypassing RLS policies
 */
let supabaseAdmin: SupabaseClient | null = null;

export const getSupabaseAdmin = (supabaseUrl: string, supabaseServiceKey: string): SupabaseClient => {
  if (supabaseAdmin) {
    return supabaseAdmin;
  }

  if (!supabaseUrl || !supabaseServiceKey) {
    throw new Error('SUPABASE_URL and SUPABASE_SERVICE_KEY must be defined in environment variables');
  }

  supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });

  return supabaseAdmin;
};
