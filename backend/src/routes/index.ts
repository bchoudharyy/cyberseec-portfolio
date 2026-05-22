import { Router } from 'express';
import authRoutes from './auth.routes';
import adminRoutes from './admin.routes';
import blogRoutes from './blog.routes';
import contactRoutes from './contact.routes';
import projectRoutes from './project.routes';

const router = Router();

router.use('/auth', authRoutes);
router.use('/admin', adminRoutes);
router.use('/blogs', blogRoutes);
router.use('/contact', contactRoutes);
router.use('/projects', projectRoutes);

export default router;
