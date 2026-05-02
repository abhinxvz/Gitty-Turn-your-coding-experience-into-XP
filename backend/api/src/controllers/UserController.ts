import { Request, Response } from 'express';
import { UserModel } from '../models/User';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

export class UserController {
  async register(req: Request, res: Response): Promise<void> {
    try {
      const { username, email, password } = req.body;

      // Check if user already exists
      const existingEmail = await UserModel.findByEmail(email);
      const existingUsername = await UserModel.findByUsername(username);

      if (existingEmail || existingUsername) {
        res.status(400).json({ error: 'User already exists' });
        return;
      }

      // Hash password
      const hashedPassword = await bcrypt.hash(password, 10);

      // Create user
      const user = await UserModel.create({
        username,
        email,
        password: hashedPassword
      });

      // Generate JWT token
      const token = jwt.sign(
        { userId: user.id },
        process.env.JWT_SECRET || 'secret',
        { expiresIn: '7d' }
      );

      res.status(201).json({
        user: {
          id: user.id,
          username: user.username,
          email: user.email,
          totalXP: user.totalXP,
          level: user.level,
          streak: user.streak
        },
        token
      });
    } catch (error) {
      console.error('Registration error:', error);
      res.status(500).json({ error: 'Registration failed' });
    }
  }

  async login(req: Request, res: Response): Promise<void> {
    try {
      const { email, password } = req.body;

      // Find user by email
      const user = await UserModel.findByEmail(email);
      if (!user) {
        res.status(401).json({ error: 'Invalid credentials' });
        return;
      }

      // Verify password
      const isValid = await bcrypt.compare(password, user.password);
      if (!isValid) {
        res.status(401).json({ error: 'Invalid credentials' });
        return;
      }

      // Update last active
      await UserModel.update(user.id, { lastActive: new Date() });

      // Generate JWT token
      const token = jwt.sign(
        { userId: user.id },
        process.env.JWT_SECRET || 'secret',
        { expiresIn: '7d' }
      );

      res.json({
        user: {
          id: user.id,
          username: user.username,
          email: user.email,
          totalXP: user.totalXP,
          level: user.level,
          streak: user.streak
        },
        token
      });
    } catch (error) {
      console.error('Login error:', error);
      res.status(500).json({ error: 'Login failed' });
    }
  }

  async getProfile(req: Request, res: Response): Promise<void> {
    try {
      const user = await UserModel.findById(req.user.userId);
      if (!user) {
        res.status(404).json({ error: 'User not found' });
        return;
      }

      res.json({
        id: user.id,
        username: user.username,
        email: user.email,
        totalXP: user.totalXP,
        level: user.level,
        streak: user.streak,
        lastActive: user.lastActive,
        createdAt: user.createdAt
      });
    } catch (error) {
      console.error('Get profile error:', error);
      res.status(500).json({ error: 'Failed to fetch profile' });
    }
  }

  async updateProfile(req: Request, res: Response): Promise<void> {
    try {
      const { username } = req.body;
      const userId = req.user.userId;

      // Check if username is taken by another user
      if (username) {
        const existingUser = await UserModel.findByUsername(username);
        if (existingUser && existingUser.id !== userId) {
          res.status(400).json({ error: 'Username already taken' });
          return;
        }
      }

      const user = await UserModel.update(userId, { username });

      res.json({
        id: user.id,
        username: user.username,
        email: user.email,
        totalXP: user.totalXP,
        level: user.level,
        streak: user.streak
      });
    } catch (error) {
      console.error('Update profile error:', error);
      res.status(500).json({ error: 'Failed to update profile' });
    }
  }

  async getLeaderboard(req: Request, res: Response): Promise<void> {
    try {
      const limit = parseInt(req.query.limit as string) || 10;
      const users = await UserModel.findAll();

      const leaderboard = users.slice(0, limit).map(user => ({
        id: user.id,
        username: user.username,
        totalXP: user.totalXP,
        level: user.level,
        streak: user.streak
      }));

      res.json(leaderboard);
    } catch (error) {
      console.error('Get leaderboard error:', error);
      res.status(500).json({ error: 'Failed to fetch leaderboard' });
    }
  }

  async updateStreak(req: Request, res: Response): Promise<void> {
    try {
      const userId = req.user.userId;
      const user = await UserModel.updateStreak(userId);

      res.json({
        streak: user.streak,
        lastActive: user.lastActive
      });
    } catch (error) {
      console.error('Update streak error:', error);
      res.status(500).json({ error: 'Failed to update streak' });
    }
  }

  async addXP(req: Request, res: Response): Promise<void> {
    try {
      const userId = req.user.userId;
      const { xp } = req.body;

      if (!xp || xp <= 0) {
        res.status(400).json({ error: 'Invalid XP amount' });
        return;
      }

      const user = await UserModel.addXP(userId, xp);

      res.json({
        totalXP: user.totalXP,
        level: user.level
      });
    } catch (error) {
      console.error('Add XP error:', error);
      res.status(500).json({ error: 'Failed to add XP' });
    }
  }
}

export default new UserController();
