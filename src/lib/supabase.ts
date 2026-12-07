import { createClient, type SupabaseClient } from '@supabase/supabase-js';

declare const __RANQNITE_SUPABASE_URL__: string;
declare const __RANQNITE_SUPABASE_ANON_KEY__: string;

function cleanEnv(val: unknown): string {
  if (typeof val !== 'string') return '';
  return val.trim().replace(/^["']|["']$/g, '');
}

function isValidHttpUrl(val: string): boolean {
  try {
    const parsed = new URL(val);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

const rawUrl = cleanEnv(
  (typeof __RANQNITE_SUPABASE_URL__ !== 'undefined' ? __RANQNITE_SUPABASE_URL__ : '') ||
    import.meta.env.VITE_SUPABASE_URL ||
    import.meta.env.NEXT_PUBLIC_SUPABASE_URL
);

const rawAnonKey = cleanEnv(
  (typeof __RANQNITE_SUPABASE_ANON_KEY__ !== 'undefined' ? __RANQNITE_SUPABASE_ANON_KEY__ : '') ||
    import.meta.env.VITE_SUPABASE_ANON_KEY ||
    import.meta.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);

export const isSupabaseConfigured = Boolean(
  rawUrl &&
    rawAnonKey &&
    isValidHttpUrl(rawUrl) &&
    !rawUrl.includes('your-project-ref') &&
    !rawAnonKey.includes('your-public-anon-key')
);

let client: SupabaseClient | null = null;
if (isSupabaseConfigured) {
  try {
    client = createClient(rawUrl, rawAnonKey, {
      auth: {
        autoRefreshToken: true,
        persistSession: true,
        detectSessionInUrl: true,
      },
    });
  } catch {
    client = null;
  }
}

export const supabase: SupabaseClient | null = client;
