import { createClient } from "@supabase/supabase-js";

const supabaseUrl =
  "https://ubgacyqavlxfsyngkpku.supabase.co";

const supabaseAnonKey =
  "sb_publishable_G4QO1v3AhU2o72zFHMNwWQ_LN02eWrp";

export const supabase =
  createClient(
    supabaseUrl,
    supabaseAnonKey
  );