// Shared admin sign-in for the sync scripts.
// Reads SUPABASE_ADMIN_EMAIL and SUPABASE_ADMIN_PASSWORD from the environment.
// If they are not set, the script also checks the project .env file (not tracked by git).
import { existsSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const envFile = join(ROOT, '.env');

if (existsSync(envFile) && (!process.env.SUPABASE_ADMIN_EMAIL || !process.env.SUPABASE_ADMIN_PASSWORD)) {
  try {
    process.loadEnvFile(envFile);
  } catch {
    // Keep the values that are already set.
  }
}

export const readAdminCredentials = () => {
  const email = (process.env.SUPABASE_ADMIN_EMAIL || process.env.VITE_ADMIN_EMAIL || '').trim();
  const password = process.env.SUPABASE_ADMIN_PASSWORD || '';
  if (!email || !password) {
    console.error('Missing SUPABASE_ADMIN_EMAIL or SUPABASE_ADMIN_PASSWORD. Set them in the environment or in .env, then run again.');
    process.exit(1);
  }
  return { email, password };
};

export const signInAdmin = async (supabase) => {
  const { data, error } = await supabase.auth.signInWithPassword(readAdminCredentials());
  if (error) {
    console.error('Authentication failed:', error.message);
    process.exit(1);
  }
  return data;
};
