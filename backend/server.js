import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import { initSupabase } from './config/supabase.js';
import authRoutes from './routes/authRoutes.js';
import complaintRoutes from './routes/complaintRoutes.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, '.env') });

// Initialize database connection
await initSupabase();

const app = express();

app.use(cors());
app.use(express.json());

const uploadsDir = path.resolve(__dirname, 'uploads');
fs.mkdirSync(uploadsDir, { recursive: true });
app.use('/api/uploads', express.static(uploadsDir));
app.use('/uploads', express.static(uploadsDir));

// Public health checks (accessible via root / or /api prefix)
app.get(['/', '/api'], (req, res) => {
  res.json({
    status: 'online',
    message: 'ResolveHub Supabase Redressal API is operational',
    institution: 'Guru Nanak Dev Engineering College (GNDEC)',
  });
});

// Authentication routes (supporting both /api/auth and /auth)
app.use('/api/auth', authRoutes);
app.use('/auth', authRoutes);

// Complaints & Grievance routes (supporting both /api/complaints and /complaints)
app.use('/api/complaints', complaintRoutes);
app.use('/complaints', complaintRoutes);

const PORT = process.env.PORT || 5001;

if (process.env.NODE_ENV !== 'test') {
  const server = app.listen(PORT, () => {
    console.log(`ResolveHub backend service running on port ${PORT}`);
  });

  server.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
      console.warn(`⚠️ Port ${PORT} is in use. Retrying on port ${Number(PORT) + 1}...`);
      server.listen(Number(PORT) + 1);
    } else {
      console.error('Server error:', err);
    }
  });
}

export default app;
