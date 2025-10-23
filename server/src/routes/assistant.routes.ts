import { Router } from 'express';
import { chat, getHistory, provideFeedback } from '../controllers/assistant.controller';
import { authenticate } from '../middleware/auth.middleware';

const router = Router();

router.post('/chat', authenticate, chat);
router.get('/history', authenticate, getHistory);
router.post('/feedback', authenticate, provideFeedback);

export default router;
