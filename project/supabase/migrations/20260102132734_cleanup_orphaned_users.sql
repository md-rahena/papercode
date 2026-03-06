/*
  # Clean up orphaned auth users
  
  This migration removes orphaned authentication users that don't have corresponding profiles.
  This is done to allow fresh signup during development/testing.
*/

DELETE FROM auth.users 
WHERE id NOT IN (SELECT id FROM profiles) 
AND created_at < now();
