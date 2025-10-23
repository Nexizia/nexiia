import { Router } from 'express';
import {
  getPosts,
  createPost,
  getPost,
  updatePost,
  deletePost,
  likePost,
  addComment,
} from '../controllers/community.controller';
import { authenticate } from '../middleware/auth.middleware';

const router = Router();

router.get('/posts', authenticate, getPosts);
router.post('/posts', authenticate, createPost);
router.get('/posts/:id', authenticate, getPost);
router.put('/posts/:id', authenticate, updatePost);
router.delete('/posts/:id', authenticate, deletePost);
router.post('/posts/:id/like', authenticate, likePost);
router.post('/posts/:id/comments', authenticate, addComment);

export default router;
