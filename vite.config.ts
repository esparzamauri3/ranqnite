import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv } from 'vite';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const pick = (...keys: string[]) => {
    for (const k of keys) {
      const val = env[k] || process.env[k];
      if (val && val.trim()) return val.trim().replace(/^["']|["']$/g, '');
    }
    return '';
  };

  const supabaseUrl = pick(
    'VITE_SUPABASE_URL',
    'NEXT_PUBLIC_SUPABASE_URL',
    'SUPABASE_URL'
  );
  const supabaseAnonKey = pick(
    'VITE_SUPABASE_ANON_KEY',
    'NEXT_PUBLIC_SUPABASE_ANON_KEY',
    'NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY',
    'SUPABASE_ANON_KEY',
    'SUPABASE_PUBLISHABLE_KEY'
  );

  return {
    plugins: [react(), tailwindcss()],
    envPrefix: ['VITE_', 'NEXT_PUBLIC_'],
    define: {
      __RANQNITE_SUPABASE_URL__: JSON.stringify(supabaseUrl),
      __RANQNITE_SUPABASE_ANON_KEY__: JSON.stringify(supabaseAnonKey),
    },
  };
});
