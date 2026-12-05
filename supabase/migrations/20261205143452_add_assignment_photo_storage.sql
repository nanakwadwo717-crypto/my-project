/*
# Add private photo storage for teacher-posted assignments

1. Purpose
   Teachers post assignments with photos. Photos are uploaded to a private
   Supabase Storage bucket and shown to students through short-lived signed
   URLs, so images are never permanently public.

2. New bucket
   - `assignment-photos` (private)
     - max file size 5 MB
     - only jpeg / png / webp images allowed (enforced by storage itself)
     - all objects live under the single `assignments/` folder prefix

3. Security
   - INSERT policy: uploads allowed only into bucket `assignment-photos`,
     only under the `assignments/` folder — a caller cannot write anywhere else.
   - SELECT policy: reads allowed only in that same bucket/folder; this is what
     lets the app mint signed URLs for children to view the photos.
   - No DELETE/UPDATE policies: posted photos are not editable via the API.
   - The storage API itself enforces size and mime type, so client checks are
     just friendly hints.
*/

INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'assignment-photos',
  'assignment-photos',
  false,
  5242880,
  ARRAY['image/jpeg','image/png','image/webp']
)
ON CONFLICT (id) DO UPDATE
  SET file_size_limit = EXCLUDED.file_size_limit,
      allowed_mime_types = EXCLUDED.allowed_mime_types;

DROP POLICY IF EXISTS "assignment_photos_insert" ON storage.objects;
CREATE POLICY "assignment_photos_insert"
ON storage.objects FOR INSERT
TO anon, authenticated
WITH CHECK (
  bucket_id = 'assignment-photos'
  AND (storage.foldername(name))[1] = 'assignments'
);

DROP POLICY IF EXISTS "assignment_photos_read" ON storage.objects;
CREATE POLICY "assignment_photos_read"
ON storage.objects FOR SELECT
TO anon, authenticated
USING (
  bucket_id = 'assignment-photos'
  AND (storage.foldername(name))[1] = 'assignments'
);