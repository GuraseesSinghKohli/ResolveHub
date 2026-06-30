import { initSupabase } from './supabase.js';

const connectDB = async () => {
  return await initSupabase();
};

export default connectDB;
