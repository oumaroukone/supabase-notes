const { data, error } = await supabase.storage
  .from("avatars")
  .upload("user1.png", file);
