import { Router } from 'express';
import {
  getConversations,
  getMessages,
  sendMessage,
  markAsRead,
} from '../controllers/message.controller';
import { authenticate } from '../middleware/auth.middleware';

const router = Router();

router.get('/conversations', authenticate, getConversations);
router.get('/:recipientId', authenticate, getMessages);
router.post('/', authenticate, sendMessage);
router.put('/:messageId/read', authenticate, markAsRead);

export default router;
