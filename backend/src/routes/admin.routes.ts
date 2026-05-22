import { Router } from 'express';
import { authorizeAdmin } from '../middleware/auth.middleware';
import { getDashboardStats, getAuditLogs, getSecurityAlerts } from '../controllers/admin.controller';

const router = Router();

router.use(authorizeAdmin);
router.get('/stats', getDashboardStats);
router.get('/audit-logs', getAuditLogs);
router.get('/security-alerts', getSecurityAlerts);

export default router;
