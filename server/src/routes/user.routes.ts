import { Router } from 'express';
import {
  getUser,
  updateUser,
  updateProfile,
  updatePhilosophicalAlignment,
} from '../controllers/user.controller';
import { authenticate } from '../middleware/auth.middleware';

const router = Router();

router.get('/:id', authenticate, getUser);
router.put('/:id', authenticate, updateUser);
router.put('/:id/profile', authenticate, updateProfile);
router.put('/:id/alignment', authenticate, updatePhilosophicalAlignment);

export default router;
