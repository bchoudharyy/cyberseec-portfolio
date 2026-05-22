import { Router } from 'express';
import { authorizeAdmin } from '../middleware/auth.middleware';
import { getProjects, createProject } from '../controllers/project.controller';

const router = Router();

router.get('/', getProjects);
router.post('/', authorizeAdmin, createProject);

export default router;
