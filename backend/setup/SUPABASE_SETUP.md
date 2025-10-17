# Supabase Setup Guide

## 1. Create Supabase Project
1. Go to [supabase.com](https://supabase.com)
2. Create a new project
3. Note down your project URL and API keys

## 2. Set up Database Schema
1. Go to your Supabase dashboard
2. Navigate to SQL Editor
3. Run the SQL script from `supabase-schema.sql`

## 3. Create Storage Bucket
1. Go to Storage in your Supabase dashboard
2. Create a new bucket named `images`
3. Make it public by enabling "Public bucket" option
4. Set up the following policies for the bucket:
   - Allow public read access
   - Allow authenticated insert/update

## 4. Configure Environment Variables
Update your `.env` file with:
```
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_KEY=your-service-role-key
```

## 5. Storage Bucket Policies
In the Storage section, set up these policies for the `images` bucket:

### Policy 1: Public Read Access
```sql
CREATE POLICY "Public read access" ON storage.objects
FOR SELECT USING (bucket_id = 'images');
```

### Policy 2: Authenticated Upload
```sql
CREATE POLICY "Authenticated users can upload" ON storage.objects
FOR INSERT WITH CHECK (bucket_id = 'images');
```

### Policy 3: Authenticated Update
```sql
CREATE POLICY "Authenticated users can update" ON storage.objects
FOR UPDATE USING (bucket_id = 'images');
```

## 6. Test the Setup
Run the backend server and test the upload functionality to ensure everything is working correctly.

## Notes
- The service key bypasses RLS policies, so use it carefully
- For production, consider implementing proper authentication
- Monitor your Supabase usage to stay within limits