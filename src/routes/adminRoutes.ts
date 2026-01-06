import { Router } from 'express';
import { 
  getDashboardStats, 
  getNotifications, 
  getUnreadNotificationCount, 
  markNotificationAsRead,
  approveVolunteer
} from '../controllers/adminController';

const router = Router();

// Admin dashboard routes
router.get('/dashboard', getDashboardStats);
router.get('/notifications', getNotifications);
router.get('/notifications/unread', getUnreadNotificationCount);
router.put('/notifications/:id/read', markNotificationAsRead);
router.put('/volunteers/:id/approve', approveVolunteer);

export default router;