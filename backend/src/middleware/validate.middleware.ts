import { Request, Response, NextFunction } from 'express';

export const validateAuth = (req: Request, res: Response, next: NextFunction) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ message: 'Email and password are required.' });
  if (typeof email !== 'string' || typeof password !== 'string') return res.status(400).json({ message: 'Invalid input type.' });
  return next();
};

export const validateContact = (req: Request, res: Response, next: NextFunction) => {
  const { name, email, message } = req.body;
  if (!name || !email || !message) return res.status(400).json({ message: 'All contact fields are required.' });
  if (typeof name !== 'string' || typeof email !== 'string' || typeof message !== 'string') return res.status(400).json({ message: 'Invalid input type.' });
  return next();
};
