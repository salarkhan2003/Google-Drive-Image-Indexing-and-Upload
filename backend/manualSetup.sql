-- Manual Supabase Setup
-- Copy and paste this into your Supabase SQL Editor

-- 1. Create images table
CREATE TABLE IF NOT EXISTS images (
  id TEXT PRIMARY KEY,
  filename TEXT NOT NULL,
  url TEXT NOT NULL,
  upload_date TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  file_size INTEGER,
  metadata JSONB DEFAULT '{}'::jsonb,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_images_upload_date ON images(upload_date DESC);
CREATE INDEX IF NOT EXISTS idx_images_filename ON images(filename);

-- 3. Create updated_at trigger function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- 4. Create trigger
DROP TRIGGER IF EXISTS update_images_updated_at ON images;
CREATE TRIGGER update_images_updated_at BEFORE UPDATE ON images
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- 5. Enable RLS (Row Level Security)
ALTER TABLE images ENABLE ROW LEVEL SECURITY;

-- 6. Create policies for public access (adjust as needed for your security requirements)
CREATE POLICY "Public read access" ON images
  FOR SELECT USING (true);

CREATE POLICY "Public insert access" ON images
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Public update access" ON images
  FOR UPDATE USING (true);

-- 7. Insert a test record to verify everything works
INSERT INTO images (id, filename, url, file_size, metadata) 
VALUES (
  'test-image-1', 
  'test.jpg', 
  'https://example.com/test.jpg', 
  1024, 
  '{"test": true}'::jsonb
) ON CONFLICT (id) DO NOTHING;

-- 8. Test query
SELECT * FROM images WHERE id = 'test-image-1';