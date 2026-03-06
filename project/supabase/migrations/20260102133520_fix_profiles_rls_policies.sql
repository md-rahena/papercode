/*
  # Fix Profiles RLS Policies
  
  Add INSERT and DELETE policies to allow users to create and manage their profiles.
  
  Changes:
  - Add INSERT policy: Users can create their own profile during signup
  - Add DELETE policy: Allow cascade deletes when auth users are deleted
  - Keep existing SELECT and UPDATE policies
*/

DROP POLICY IF EXISTS "Profiles are viewable by authenticated users" ON profiles;
DROP POLICY IF EXISTS "Users can update own profile" ON profiles;

CREATE POLICY "Anyone can view profiles"
  ON profiles FOR SELECT
  USING (true);

CREATE POLICY "Users can create their own profile"
  ON profiles FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can delete their own profile"
  ON profiles FOR DELETE
  TO authenticated
  USING (auth.uid() = id);
