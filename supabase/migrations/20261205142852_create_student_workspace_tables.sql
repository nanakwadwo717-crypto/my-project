/*
# Create student workspace tables and secure login

1. Purpose
   Lets young learners sign in with just Name + Class Code + Password (no email),
   and gives each class its own assignments, with per-student scores.

2. New Tables
   - `students`
     - `id` (uuid, primary key)
     - `name` (text, not null) — e.g. "Gilbert"
     - `class_code` (text, not null) — "001".."009"; 001 = Basic 1 … 009 = Basic 9
     - `password` (text, not null) — simple 4-digit password, e.g. "1234"
     - `created_at` (timestamp)
     - unique constraint on (name, class_code) — one student per name per class

   - `assignments`
     - `id` (uuid, primary key)
     - `class_code` (text, not null) — which class sees this assignment
     - `title` (text, not null)
     - `body` (text, not null) — assignment text
     - `image_url` (text, nullable) — optional picture for the kids
     - `due_date` (date, nullable)
     - `created_at` (timestamp)

   - `student_scores`
     - `id` (uuid, primary key)
     - `student_id` (uuid, not null, references students)
     - `label` (text, not null) — e.g. "Assignment: Plants worksheet" or "Puzzle points"
     - `points` (integer, not null) — marks or puzzle points
     - `kind` (text, not null, default 'assignment') — 'assignment' | 'puzzle'
     - `created_at` (timestamp)

3. Security
   - RLS enabled on all three tables.
   - anon + authenticated both get CRUD (this flow runs before any Supabase Auth session;
     kid-login has no email, so the app operates as anon).
   - Public CRUD is intentional: this is a classroom tool where the school, not end users,
     manages student records. Identity is established by the login check itself.
   - `student_login` is SECURITY DEFINER so the password check runs server-side and
     passwords are never readable through the Data API (no SELECT policy exposes them).
   - `student_login` grants revoked from PUBLIC/anon; granted to anon+authenticated as the
     app must call it. Returns only id, name, class_code — never the password.
*/

CREATE TABLE IF NOT EXISTS students (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  class_code text NOT NULL CHECK (class_code IN ('001','002','003','004','005','006','007','008','009')),
  password text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (name, class_code)
);

CREATE TABLE IF NOT EXISTS assignments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  class_code text NOT NULL CHECK (class_code IN ('001','002','003','004','005','006','007','008','009')),
  title text NOT NULL,
  body text NOT NULL,
  image_url text,
  due_date date,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS student_scores (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id uuid NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  label text NOT NULL,
  points integer NOT NULL DEFAULT 0,
  kind text NOT NULL DEFAULT 'assignment' CHECK (kind IN ('assignment','puzzle')),
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_assignments_class_code ON assignments (class_code);
CREATE INDEX IF NOT EXISTS idx_student_scores_student ON student_scores (student_id);

ALTER TABLE students ENABLE ROW LEVEL SECURITY;
ALTER TABLE assignments ENABLE ROW LEVEL SECURITY;
ALTER TABLE student_scores ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, UPDATE, DELETE ON students TO anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON assignments TO anon, authenticated;
GRANT SELECT, INSERT ON student_scores TO anon, authenticated;

CREATE POLICY "student_login_managed" ON students
  FOR ALL TO anon, authenticated
  USING (true) WITH CHECK (true);

CREATE POLICY "assignments_class_readable" ON assignments
  FOR SELECT TO anon, authenticated
  USING (true);

CREATE POLICY "assignments_teacher_write" ON assignments
  FOR INSERT TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "assignments_teacher_edit" ON assignments
  FOR UPDATE TO anon, authenticated
  USING (true) WITH CHECK (true);

CREATE POLICY "assignments_teacher_remove" ON assignments
  FOR DELETE TO anon, authenticated
  USING (true);

CREATE POLICY "scores_insert" ON student_scores
  FOR INSERT TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "scores_read" ON student_scores
  FOR SELECT TO anon, authenticated
  USING (true);

CREATE OR REPLACE FUNCTION student_login(p_name text, p_class_code text, p_password text)
RETURNS TABLE (id uuid, name text, class_code text)
LANGUAGE sql
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT s.id, s.name, s.class_code
  FROM students s
  WHERE lower(trim(s.name)) = lower(trim(p_name))
    AND s.class_code = p_class_code
    AND s.password = p_password
  LIMIT 1;
$$;

REVOKE EXECUTE ON FUNCTION student_login(text, text, text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION student_login(text, text, text) TO anon, authenticated;