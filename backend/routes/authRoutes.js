import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { Router } from 'express';
import dbService from '../services/dbService.js';

const router = Router();

const generateToken = (id, role) => {
  const secret = process.env.JWT_SECRET || 'gndec_resolvehub_jwt_secret_key_2026';
  return jwt.sign({ id, role }, secret, {
    expiresIn: '30d',
  });
};

router.post('/register', async (req, res) => {
  return res.status(403).json({
    message:
      'Public account registration is disabled. Student and faculty accounts are pre-provisioned with their institutional GNDEC college emails.',
  });
});

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Please provide email and password' });
    }

    const cleanEmail = email.trim().toLowerCase();
    const user = await dbService.getUserByEmail(cleanEmail);

    if (!user) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    // Verify password with bcrypt
    const isMatch = await bcrypt.compare(password, user.password);

    if (isMatch) {
      return res.json({
        _id: user.id,
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        token: generateToken(user.id, user.role),
      });
    } else {
      return res.status(401).json({ message: 'Invalid email or password' });
    }
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: error.message || 'Server error during login' });
  }
});

export default router;
