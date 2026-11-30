import { createClient } from "@supabase/supabase-js";
import { getSupabaseSecretKey, getSupabaseUrl } from "@/lib/supabase/env";

/**
 * Creates an admin Supabase client using the Secret Key (formerly service_role).
 *
 * NOTE: This client bypasses Row Level Security (RLS) and is strictly server-only.
 * Never import or execute this on the client or in browser contexts.
 */
export function createAdminClient() {
  return createClient(getSupabaseUrl(), getSupabaseSecretKey(), {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
}
