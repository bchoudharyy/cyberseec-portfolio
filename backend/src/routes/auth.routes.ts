import { Router } from 'express';
import { login, refreshToken, register, forgotPassword } from '../controllers/auth.controller';
import { validateAuth } from '../middleware/validate.middleware';

const router = Router();

router.post('/register', validateAuth, register);
router.post('/login', validateAuth, login);
router.post('/refresh', refreshToken);
router.post('/forgot-password', forgotPassword);

export default router;
