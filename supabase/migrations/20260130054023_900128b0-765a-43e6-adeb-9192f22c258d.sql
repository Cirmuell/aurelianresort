-- Create storage bucket for apartment images
INSERT INTO storage.buckets (id, name, public) 
VALUES ('apartment-images', 'apartment-images', true)
ON CONFLICT (id) DO NOTHING;

-- Allow public access to read apartment images
CREATE POLICY "Public can view apartment images"
ON storage.objects
FOR SELECT
USING (bucket_id = 'apartment-images');

-- Allow authenticated users to upload apartment images (for admin)
CREATE POLICY "Authenticated users can upload apartment images"
ON storage.objects
FOR INSERT
WITH CHECK (bucket_id = 'apartment-images' AND auth.role() = 'authenticated');

-- Allow authenticated users to update apartment images
CREATE POLICY "Authenticated users can update apartment images"
ON storage.objects
FOR UPDATE
USING (bucket_id = 'apartment-images' AND auth.role() = 'authenticated');

-- Allow authenticated users to delete apartment images
CREATE POLICY "Authenticated users can delete apartment images"
ON storage.objects
FOR DELETE
USING (bucket_id = 'apartment-images' AND auth.role() = 'authenticated');

-- Add is_admin column to profiles for admin dashboard access
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS is_admin BOOLEAN DEFAULT false;