import { Request, Response, NextFunction } from 'express';
import AuditLog from '../models/AuditLog';
import User from '../models/User';
import Project from '../models/Project';
import Message from '../models/Message';

export const getDashboardStats = async (_req: Request, res: Response, next: NextFunction) => {
  try {
    const users = await User.countDocuments();
    const projects = await Project.countDocuments();
    const messages = await Message.countDocuments({ read: false });

    return res.json({ users, projects, unreadMessages: messages });
  } catch (error) {
    next(error);
  }
};

export const getAuditLogs = async (_req: Request, res: Response, next: NextFunction) => {
  try {
    const logs = await AuditLog.find().sort({ createdAt: -1 }).limit(30);
    return res.json({ logs });
  } catch (error) {
    next(error);
  }
};

export const getSecurityAlerts = async (_req: Request, res: Response, next: NextFunction) => {
  try {
    const alerts = await AuditLog.find({ level: 'alert' }).sort({ createdAt: -1 }).limit(15);
    return res.json({ alerts });
  } catch (error) {
    next(error);
  }
};
