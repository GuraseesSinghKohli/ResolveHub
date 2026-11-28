import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.resolve(__dirname, '../.env') });

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey =
  process.env.SUPABASE_SERVICE_ROLE_KEY ||
  process.env.SUPABASE_ANON_KEY ||
  process.env.SUPABASE_KEY;

export const isConfigured = Boolean(
  supabaseUrl &&
  supabaseKey &&
  !supabaseUrl.includes('placeholder') &&
  !supabaseUrl.includes('your-project') &&
  !supabaseUrl.includes('your-supabase') &&
  !supabaseKey.includes('your_supabase')
);

// Supabase client instance
export const supabase = isConfigured
  ? createClient(supabaseUrl, supabaseKey, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
    })
  : null;

/**
 * Health check & initialization logger
 */
export const initSupabase = async () => {
  if (isConfigured && supabase) {
    try {
      const { data, error } = await supabase.from('users').select('id').limit(1);
      if (error) {
        console.warn(`⚠️ Supabase connection warning: ${error.message}`);
        console.warn('   Ensure you have executed supabase/schema.sql in your Supabase SQL Editor.');
      } else {
        console.log(`⚡ Supabase PostgreSQL Connected: ${supabaseUrl}`);
      }
    } catch (err) {
      console.warn(`⚠️ Supabase connection check warning: ${err.message}`);
    }
  } else {
    console.log('ℹ️ Supabase credentials pending in backend/.env.');
    console.log('   Running in local development mode with pre-seeded GNDEC institutional records.');
    console.log('   To connect live Supabase database, paste SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in .env');
  }
};

export default supabase;
