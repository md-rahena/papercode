/*
  # Fix Signup RLS Issue
  
  Allow anonymous (unauthenticated) users to insert their own profile during signup,
  since they're not yet in the authenticated state when creating the initial profile.
  
  Changes:
  - Change INSERT policy from "TO authenticated" to "TO anon, authenticated"
  - This allows newly created auth users to insert their profile during signup
*/

DROP POLICY IF EXISTS "Users can create their own profile" ON profiles;

CREATE POLICY "Users can create their own profile"
  ON profiles FOR INSERT
  TO anon, authenticated
  WITH CHECK (auth.uid() = id);
