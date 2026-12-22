import { createClient } from "@supabase/supabase-js";
const supabase = createClient("URL", "KEY");
await supabase.auth.signInWithPassword({ email, password });
