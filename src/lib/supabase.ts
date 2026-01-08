import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Check if variables are missing or default
export const isSupabaseConfigured = Boolean(
    supabaseUrl &&
    supabaseAnonKey &&
    supabaseUrl !== 'your-project-url' &&
    supabaseUrl !== 'https://placeholder.supabase.co'
);

// Use placeholder if not configured to prevent createClient from crashing if keys are empty strings
const validUrl = isSupabaseConfigured ? supabaseUrl! : 'https://placeholder.supabase.co';
const validKey = isSupabaseConfigured ? supabaseAnonKey! : 'placeholder-key';

export const supabase = createClient(validUrl, validKey);
