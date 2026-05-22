import { Router } from 'express';
import { createBlogPost, getBlogPosts, getBlogPostBySlug } from '../controllers/blog.controller';
import { authorizeAdmin } from '../middleware/auth.middleware';

const router = Router();

router.get('/', getBlogPosts);
router.get('/:slug', getBlogPostBySlug);
router.post('/', authorizeAdmin, createBlogPost);

export default router;
