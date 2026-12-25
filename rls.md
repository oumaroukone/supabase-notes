# Row Level Security
```sql
CREATE POLICY "own rows" ON messages
  FOR SELECT USING (auth.uid() = user_id);
