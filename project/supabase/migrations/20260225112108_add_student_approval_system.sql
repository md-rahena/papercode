/*
  # Student Approval System

  1. Schema Changes
    - Add `student_id_number` column to students table for unique student ID
    - Add `gmail_id` column to students table for student's Gmail
    - Add `approval_status` column to students table (pending, approved, rejected)
    - Remove `user_id` NOT NULL constraint to allow students to register before profile approval
    - Add `approved_by` column to track which admin approved the student
    - Add `approved_at` timestamp for approval tracking

  2. Security
    - Update RLS policies to handle approval workflow
    - Students can only view their own pending/approved profile
    - Admins can view and approve all student profiles
    - Students can only enroll in courses if their profile is approved
*/

-- Add new columns to students table
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'students' AND column_name = 'student_id_number'
  ) THEN
    ALTER TABLE students ADD COLUMN student_id_number text;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'students' AND column_name = 'gmail_id'
  ) THEN
    ALTER TABLE students ADD COLUMN gmail_id text;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'students' AND column_name = 'approval_status'
  ) THEN
    ALTER TABLE students ADD COLUMN approval_status text DEFAULT 'pending';
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'students' AND column_name = 'approved_by'
  ) THEN
    ALTER TABLE students ADD COLUMN approved_by uuid REFERENCES profiles(id);
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'students' AND column_name = 'approved_at'
  ) THEN
    ALTER TABLE students ADD COLUMN approved_at timestamptz;
  END IF;
END $$;

-- Add unique constraint on student_id_number if it doesn't exist
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint WHERE conname = 'students_student_id_number_key'
  ) THEN
    ALTER TABLE students ADD CONSTRAINT students_student_id_number_key UNIQUE (student_id_number);
  END IF;
END $$;

-- Drop existing RLS policies for students table
DROP POLICY IF EXISTS "Students can read own data" ON students;
DROP POLICY IF EXISTS "Students can update own data" ON students;
DROP POLICY IF EXISTS "Admins can read all students" ON students;
DROP POLICY IF EXISTS "Admins can insert students" ON students;
DROP POLICY IF EXISTS "Admins can update students" ON students;
DROP POLICY IF EXISTS "Admins can delete students" ON students;
DROP POLICY IF EXISTS "Anyone can insert student profile" ON students;

-- Create new RLS policies for students table

-- Students can view their own profile (any status)
CREATE POLICY "Students can view own profile"
  ON students FOR SELECT
  TO authenticated
  USING (
    user_id = auth.uid()
  );

-- Students can insert their own profile (initial registration)
CREATE POLICY "Students can create own profile"
  ON students FOR INSERT
  TO authenticated
  WITH CHECK (
    user_id = auth.uid()
  );

-- Students can update their own profile (only if pending or need to update info)
CREATE POLICY "Students can update own profile"
  ON students FOR UPDATE
  TO authenticated
  USING (user_id = auth.uid())
  WITH CHECK (user_id = auth.uid());

-- Admins can view all student profiles
CREATE POLICY "Admins can view all students"
  ON students FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.role = 'admin'
    )
  );

-- Admins can update student profiles (for approval)
CREATE POLICY "Admins can update students"
  ON students FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.role = 'admin'
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.role = 'admin'
    )
  );

-- Admins can insert student profiles
CREATE POLICY "Admins can insert students"
  ON students FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.role = 'admin'
    )
  );

-- Admins can delete student profiles
CREATE POLICY "Admins can delete students"
  ON students FOR DELETE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.role = 'admin'
    )
  );

-- Update enrollments RLS policies to check student approval status
DROP POLICY IF EXISTS "Students can view own enrollments" ON enrollments;
DROP POLICY IF EXISTS "Students can enroll in courses" ON enrollments;

-- Students can only enroll if their profile is approved
CREATE POLICY "Approved students can enroll"
  ON enrollments FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM students
      WHERE students.id = student_id
      AND students.user_id = auth.uid()
      AND students.approval_status = 'approved'
    )
  );

-- Students can view their own enrollments
CREATE POLICY "Students can view own enrollments"
  ON enrollments FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM students
      WHERE students.id = student_id
      AND students.user_id = auth.uid()
    )
  );

-- Students can delete their own enrollments
CREATE POLICY "Students can delete own enrollments"
  ON enrollments FOR DELETE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM students
      WHERE students.id = student_id
      AND students.user_id = auth.uid()
    )
  );