const { createClient } = require('@supabase/supabase-js');
require('dotenv').config();

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_KEY;

if (!supabaseUrl || !supabaseServiceKey) {
  console.error('❌ Missing Supabase URL or Service Key in environment variables');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseServiceKey);

async function setupDatabase() {
  console.log('🚀 Setting up Supabase database...');

  try {
    // Create images table
    const { error: tableError } = await supabase.rpc('exec_sql', {
      sql: `
        -- Create images table for storing image metadata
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

        -- Create indexes for better performance
        CREATE INDEX IF NOT EXISTS idx_images_upload_date ON images(upload_date DESC);
        CREATE INDEX IF NOT EXISTS idx_images_filename ON images(filename);

        -- Create updated_at trigger function
        CREATE OR REPLACE FUNCTION update_updated_at_column()
        RETURNS TRIGGER AS $$
        BEGIN
            NEW.updated_at = NOW();
            RETURN NEW;
        END;
        $$ language 'plpgsql';

        -- Create trigger
        DROP TRIGGER IF EXISTS update_images_updated_at ON images;
        CREATE TRIGGER update_images_updated_at BEFORE UPDATE ON images
            FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
      `
    });

    if (tableError) {
      console.log('📝 Creating table using direct SQL...');
      
      // Try creating table directly
      const { error: createError } = await supabase
        .from('images')
        .select('*')
        .limit(1);

      if (createError && createError.message.includes('relation "images" does not exist')) {
        console.log('⚠️  Table does not exist. Please run the SQL manually in Supabase dashboard.');
        console.log('📋 SQL to run:');
        console.log(`
-- Create images table for storing image metadata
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

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_images_upload_date ON images(upload_date DESC);
CREATE INDEX IF NOT EXISTS idx_images_filename ON images(filename);
        `);
      } else {
        console.log('✅ Images table already exists or was created successfully');
      }
    } else {
      console.log('✅ Database schema created successfully');
    }

    // Test database connection
    const { data, error: testError } = await supabase
      .from('images')
      .select('count(*)')
      .limit(1);

    if (testError) {
      console.log('⚠️  Database test failed:', testError.message);
    } else {
      console.log('✅ Database connection test successful');
    }

  } catch (error) {
    console.error('❌ Error setting up database:', error.message);
  }
}

async function setupStorage() {
  console.log('📁 Setting up Supabase storage...');

  try {
    // Check if bucket exists
    const { data: buckets, error: listError } = await supabase.storage.listBuckets();
    
    if (listError) {
      console.error('❌ Error listing buckets:', listError.message);
      return;
    }

    const imagesBucket = buckets.find(bucket => bucket.name === 'images');
    
    if (!imagesBucket) {
      // Create bucket
      const { error: createError } = await supabase.storage.createBucket('images', {
        public: true,
        allowedMimeTypes: ['image/jpeg', 'image/png', 'image/gif', 'image/webp'],
        fileSizeLimit: 50 * 1024 * 1024 // 50MB
      });

      if (createError) {
        console.error('❌ Error creating storage bucket:', createError.message);
        console.log('📋 Please create the "images" bucket manually in Supabase dashboard');
      } else {
        console.log('✅ Storage bucket "images" created successfully');
      }
    } else {
      console.log('✅ Storage bucket "images" already exists');
    }

    // Test storage
    const testBuffer = Buffer.from('test');
    const { error: uploadError } = await supabase.storage
      .from('images')
      .upload('test-connection.txt', testBuffer, {
        contentType: 'text/plain',
        upsert: true
      });

    if (uploadError) {
      console.log('⚠️  Storage test failed:', uploadError.message);
    } else {
      console.log('✅ Storage connection test successful');
      
      // Clean up test file
      await supabase.storage.from('images').remove(['test-connection.txt']);
    }

  } catch (error) {
    console.error('❌ Error setting up storage:', error.message);
  }
}

async function main() {
  console.log('🔧 Supabase Setup Script');
  console.log('========================');
  
  await setupDatabase();
  await setupStorage();
  
  console.log('');
  console.log('🎉 Setup complete!');
  console.log('');
  console.log('Next steps:');
  console.log('1. Update your .env file with the correct Supabase keys');
  console.log('2. If any manual steps are needed, check the output above');
  console.log('3. Start your server with: npm run dev');
}

main().catch(console.error);