import { createClient } from "@supabase/supabase-js";
import { clientEnv, serverEnv } from "../env";

export function createServerSupabaseClient() {
  const { NEXT_PUBLIC_SUPABASE_URL } = clientEnv;
  const serviceKey = serverEnv.SUPABASE_SERVICE_ROLE_KEY;

  if (!NEXT_PUBLIC_SUPABASE_URL || !serviceKey) {
    return null;
  }

  return createClient(NEXT_PUBLIC_SUPABASE_URL, serviceKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}
