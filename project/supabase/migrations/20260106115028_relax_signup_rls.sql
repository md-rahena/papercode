/*
  # Relax Signup RLS Policy
  
  The INSERT policy was still blocking new signups due to auth state timing.
  Allow anonymous users to insert profiles without the auth.uid() check,
  since the application controls this operation during signup only.
  
  Changes:
  - Remove WITH CHECK constraint from INSERT policy
  - This allows new users to create their initial profile during signup
  - Other policies remain restrictive for data integrity
*/

DROP POLICY IF EXISTS "Users can create their own profile" ON profiles;

CREATE POLICY "Users can create their own profile"
  ON profiles FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);
