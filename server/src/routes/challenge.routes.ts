import { Router } from 'express';
import {
  getChallenges,
  getChallenge,
  participateInChallenge,
  updateChallengeProgress,
} from '../controllers/challenge.controller';
import { authenticate } from '../middleware/auth.middleware';

const router = Router();

router.get('/', authenticate, getChallenges);
router.get('/:id', authenticate, getChallenge);
router.post('/:id/participate', authenticate, participateInChallenge);
router.put('/:id/progress', authenticate, updateChallengeProgress);

export default router;
