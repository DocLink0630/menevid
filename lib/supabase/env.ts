function getSupabaseUrl(): string {
  const url =
    process.env.NEXT_PUBLIC_SUPABASE_URL ??
    process.env.SUPABASE_URL;

  if (!url) {
    throw new Error(
      "Missing Supabase URL. Please set NEXT_PUBLIC_SUPABASE_URL in your environment variables.",
    );
  }

  return url;
}

function getSupabasePublishableKey(): string {
  // Modern publishable key takes priority, with fallback to legacy anon key
  const key =
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ??
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ??
    process.env.SUPABASE_PUBLISHABLE_KEY ??
    process.env.SUPABASE_ANON_KEY;

  if (!key) {
    throw new Error(
      "Missing Supabase Publishable Key. Please set NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY in your environment variables.",
    );
  }

  return key;
}

function getSupabaseSecretKey(): string {
  // Server-only: modern secret key takes priority, with alias & legacy fallback
  const key =
    process.env.SUPABASE_SECRET_KEY ??
    process.env.NEXT_SUPABASE_SECRET_KEY ??
    process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!key) {
    throw new Error(
      "Missing Supabase Secret Key. Please set SUPABASE_SECRET_KEY in your environment variables.",
    );
  }

  return key;
}

// Backward-compatible alias for existing imports
const getSupabaseAnonKey = getSupabasePublishableKey;
const getSupabaseServiceRoleKey = getSupabaseSecretKey;

export {
  getSupabaseUrl,
  getSupabasePublishableKey,
  getSupabaseSecretKey,
  getSupabaseAnonKey,
  getSupabaseServiceRoleKey,
};
