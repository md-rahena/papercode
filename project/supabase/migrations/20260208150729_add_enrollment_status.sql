/*
  # Add enrollment status system

  1. Changes to `enrollments` table
    - Add `status` column (pending, approved, rejected) with default 'pending'
    - This tracks the approval workflow for student enrollment requests

  2. Security
    - Existing RLS policies continue to work with the status field
    - Status updates controlled by admin-only policies
*/

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'enrollments' AND column_name = 'status'
  ) THEN
    ALTER TABLE enrollments ADD COLUMN status text DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected'));
  END IF;
END $$;
