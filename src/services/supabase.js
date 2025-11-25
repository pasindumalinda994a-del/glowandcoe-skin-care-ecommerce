// Supabase configuration and client
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const isSupabaseConfigured = () => {
  return Boolean(supabaseUrl) && Boolean(supabaseAnonKey);
};

// Only create client when configured to avoid runtime error during import
export const supabase = isSupabaseConfigured()
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

// Storage helpers
export const getPublicUrl = (path) => {
  if (!supabase) return '';
  const { data } = supabase.storage.from('products').getPublicUrl(path);
  return data?.publicUrl || '';
};

export default supabase;


