
import { Router, type Request, type Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import {pool} from '../config/db.js'
import { requireAuth } from '../middleware/auth.js';
import type { AuthedRequest, User } from '../types.js';

const router = Router();

// Generate JWT token
function makeToken(
  user: Pick<User, 'id' | 'email' | 'name' | 'role'>
): string {
  return jwt.sign(
    {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
    },
    process.env.JWT_SECRET as string,
    { expiresIn: '7d' }
  );
}

// Return public user information
function publicUser(user: User) {
  return {
    id: user.id,
    name: user.name,
    surname: user.surname,
    email: user.email,
    role: user.role,
    contact_number: user.contact_number || null,
    address: user.address || null,
  };
}

// REGISTER
router.post('/register', async (req: Request, res: Response) => {
  const {
    name,
    surname,
    email,
    password,
    contact_number,
    address,
  } = req.body as {
    name?: string;
    surname?: string;
    email?: string;
    password?: string;
    contact_number?: string;
    address?: string;
  };

  if (!name || !surname || !email || !password) {
    res.status(400).json({
      message: 'Name, surname, email, and password are required',
    });
    return;
  }

  if (password.length < 6) {
    res.status(400).json({
      message: 'Password must be at least 6 characters',
    });
    return;
  }

  try {
    const normalizedEmail = email.toLowerCase().trim();

    const existingUser = await pool.query(
      'SELECT id FROM users WHERE email = $1',
      [normalizedEmail]
    );

    if (existingUser.rows.length > 0) {
      res.status(400).json({
        message: 'Email already registered',
      });
      return;
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const result = await pool.query<User>(
      `INSERT INTO users
       (name, surname, email, password_hash, contact_number, address)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING id, name, surname, email, role, contact_number, address`,
      [
        name.trim(),
        surname.trim(),
        normalizedEmail,
        hashedPassword,
        contact_number || null,
        address || null,
      ]
    );

    const user = result.rows[0];

    res.status(201).json({
      message: 'Registration successful',
      user: publicUser(user),
      token: makeToken(user),
    });
  } catch (err) {
    console.error(err);

    res.status(500).json({
      message: 'Registration failed',
    });
  }
});

// LOGIN
router.post('/login', async (req: Request, res: Response) => {
  const { email, password } = req.body as {
    email?: string;
    password?: string;
  };

  if (!email || !password) {
    res.status(400).json({
      message: 'Email and password are required',
    });
    return;
  }

  try {
    const result = await pool.query<User>(
      'SELECT * FROM users WHERE email = $1',
      [email.toLowerCase().trim()]
    );

    const user = result.rows[0];

    if (!user) {
      res.status(401).json({
        message: 'Invalid email or password',
      });
      return;
    }

    const passwordMatches = await bcrypt.compare(
      password,
      user.password_hash
    );

    if (!passwordMatches) {
      res.status(401).json({
        message: 'Invalid email or password',
      });
      return;
    }

    res.json({
      message: 'Login successful',
      user: publicUser(user),
      token: makeToken(user),
    });
  } catch (err) {
    console.error(err);

    res.status(500).json({
      message: 'Login failed',
    });
  }
});

// GET CURRENT LOGGED-IN USER
router.get('/me', requireAuth, async (req: AuthedRequest, res: Response) => {
  if (!req.user) {
    res.status(401).json({ message: 'Login required' });
    return;
  }

  try {
    const result = await pool.query(
      'SELECT id, name, email, role FROM users WHERE id = $1',
      [req.user.id]
    );
    const user = result.rows[0];

    if (!user) {
      res.status(404).json({
        message: 'User not found',
      });
      return;
    }

    res.json({
      user: publicUser(user),
    });
  } catch (err) {
    console.error(err);

    res.status(500).json({
      message: 'Could not retrieve user',
    });
  }
});

// UPDATE USER PROFILE
router.put('/profile', requireAuth, async (req: AuthedRequest, res: Response) => {
  const { name, surname, contact_number, address } = req.body as {
    name?: string;
    surname?: string;
    contact_number?: string;
    address?: string;
  };

  
if (!req.user) {
  res.status(401).json({ message: 'Login required' });
  return;
}

try {
  const result = await pool.query<User>(
    `UPDATE users ...`,
    [
      name?.trim() || null,
      surname?.trim() || null,
      contact_number ?? null,
      address ?? null,
      req.user.id,
    ]
  );

    const user = result.rows[0];

    if (!user) {
      res.status(404).json({
        message: 'User not found',
      });
      return;
    }

    res.json({
      message: 'Profile updated successfully',
      user: publicUser(user),
    });
  } catch (err) {
    console.error(err);

    res.status(500).json({
      message: 'Profile update failed',
    });
  }
});

export default router;
