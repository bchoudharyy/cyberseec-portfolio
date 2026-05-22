import { Request, Response, NextFunction } from 'express';
import Project from '../models/Project';

export const getProjects = async (_req: Request, res: Response, next: NextFunction) => {
  try {
    const projects = await Project.find().sort({ createdAt: -1 });
    return res.json({ projects });
  } catch (error) {
    next(error);
  }
};

export const createProject = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const project = await Project.create(req.body);
    return res.status(201).json({ project });
  } catch (error) {
    next(error);
  }
};
