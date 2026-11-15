import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_KEY;

if (!supabaseUrl || !supabaseKey) {
  throw new Error(
    "Missing SUPABASE_URL or SUPABASE_SERVICE_KEY in environment. " +
      "Copy .env.example to .env and fill in your Supabase credentials."
  );
}

// Service-role client — has full database access.
// NEVER expose this key to the client/browser.
export const db = createClient(supabaseUrl, supabaseKey);
