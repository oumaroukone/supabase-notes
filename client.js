import { createClient } from "@supabase/supabase-js";
const supabase = createClient("URL", "KEY");
const { data } = await supabase.from("users").select("*");
