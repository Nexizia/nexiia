import { Router } from 'express';
import {
  getAllPaths,
  getPath,
  enrollInPath,
  getProgress,
  updateProgress,
} from '../controllers/learning.controller';
import { authenticate } from '../middleware/auth.middleware';

const router = Router();

router.get('/paths', authenticate, getAllPaths);
router.get('/paths/:id', authenticate, getPath);
router.post('/paths/:id/enroll', authenticate, enrollInPath);
router.get('/progress/:userId', authenticate, getProgress);
router.put('/progress/:userId/:pathId', authenticate, updateProgress);

export default router;
