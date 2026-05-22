import { Router } from 'express';
import { submitContact } from '../controllers/contact.controller';
import { validateContact } from '../middleware/validate.middleware';

const router = Router();

router.post('/', validateContact, submitContact);

export default router;
