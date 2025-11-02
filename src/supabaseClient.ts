import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = "https://auuzatmubdwxxkkvdzfc.supabase.co";
const SUPABASE_ANON_KEY =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImF1dXphdG11YmR3eHhra3ZkemZjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjIwNjQ0MzEsImV4cCI6MjA3NzY0MDQzMX0.3xzEdKh_NJyO_uNJwMhCfVsWKTeA0s5JBuKWOCuF-0E";

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);