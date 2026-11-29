import { createClient } from "@supabase/supabase-js";

const url = import.meta.env.VITE_SUPABASE_URL;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Demo mode lets the UI run without a Supabase project. It only works in `npm run dev`.
export const DEMO_MODE = import.meta.env.DEV && import.meta.env.VITE_DEMO_MODE === "true";

export const isConfigured = Boolean(url && anonKey && !url.includes("YOUR-PROJECT-REF"));

export const supabase = isConfigured
  ? createClient(url, anonKey, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true } })
  : null;

export const ALLOWED_DOMAIN = "vit.edu";

export function isVitEmail(email) {
  return /^[^\s@]+@vit\.edu$/i.test(String(email || "").trim());
}
