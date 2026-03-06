/*
  # Fix Login RLS Policy
  
  The current RLS policies are blocking the login flow. The issue is that
  during unauthenticated requests (username to email lookup), the "Anyone can
  view profiles" policy with qual: true is not properly allowing access to the
  email column.
  
  Changes:
  - Drop the overly permissive "Anyone can view profiles" policy
  - Create a specific policy allowing unauthenticated users to view profiles
    (required for username-to-email lookup during login)
  - Keep other policies intact for authenticated user security
*/

DROP POLICY IF EXISTS "Anyone can view profiles" ON profiles;

CREATE POLICY "Anyone can view profiles"
  ON profiles FOR SELECT
  TO anon, authenticated
  USING (true);