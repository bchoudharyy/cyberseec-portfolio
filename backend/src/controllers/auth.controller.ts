import { Request, Response, NextFunction } from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import User from '../models/User';
import { JWT_REFRESH_SECRET, JWT_SECRET } from '../config';
import { sendPasswordReset } from '../services/mail.service';

const createRefreshToken = (userId: string) => jwt.sign({ userId }, JWT_REFRESH_SECRET, { expiresIn: '30d' });
const createAccessToken = (userId: string, role: string) => jwt.sign({ userId, role }, JWT_SECRET, { expiresIn: '15m' });

export const register = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { email, password, name } = req.body;
    const existing = await User.findOne({ email });
    if (existing) return res.status(409).json({ message: 'Email already registered' });

    const passwordHash = await bcrypt.hash(password, 12);
    const user = await User.create({ email, name, passwordHash, role: 'admin' });
    const accessToken = createAccessToken(user.id, user.role);
    const refreshToken = createRefreshToken(user.id);

    res.cookie('refreshToken', refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 30 * 24 * 60 * 60 * 1000,
    });

    return res.status(201).json({ user: { id: user.id, email: user.email, role: user.role }, accessToken });
  } catch (error) {
    next(error);
  }
};

export const login = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(401).json({ message: 'Invalid credentials' });

    const validPassword = await bcrypt.compare(password, user.passwordHash);
    if (!validPassword) return res.status(401).json({ message: 'Invalid credentials' });

    const accessToken = createAccessToken(user.id, user.role);
    const refreshToken = createRefreshToken(user.id);

    res.cookie('refreshToken', refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 30 * 24 * 60 * 60 * 1000,
    });

    return res.json({ user: { id: user.id, email: user.email, role: user.role }, accessToken });
  } catch (error) {
    next(error);
  }
};

export const refreshToken = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const token = req.cookies.refreshToken;
    if (!token) return res.status(401).json({ message: 'No refresh token provided' });

    const payload = jwt.verify(token, JWT_REFRESH_SECRET) as { userId: string };
    const user = await User.findById(payload.userId);
    if (!user) return res.status(401).json({ message: 'Invalid refresh token' });

    const accessToken = createAccessToken(user.id, user.role);
    return res.json({ accessToken });
  } catch (error) {
    next(error);
  }
};

export const forgotPassword = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { email } = req.body;
    const user = await User.findOne({ email });
    if (user) {
      await sendPasswordReset(user.email);
    }
    return res.json({ message: 'If an account exists, a reset email has been sent.' });
  } catch (error) {
    next(error);
  }
};
