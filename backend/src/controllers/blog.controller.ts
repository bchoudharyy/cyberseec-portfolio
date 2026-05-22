import { Request, Response, NextFunction } from 'express';
import BlogPost from '../models/BlogPost';

export const getBlogPosts = async (_req: Request, res: Response, next: NextFunction) => {
  try {
    const posts = await BlogPost.find({ published: true }).sort({ publishedAt: -1 }).limit(20);
    return res.json({ posts });
  } catch (error) {
    next(error);
  }
};

export const getBlogPostBySlug = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const post = await BlogPost.findOne({ slug: req.params.slug, published: true });
    if (!post) return res.status(404).json({ message: 'Post not found' });
    return res.json({ post });
  } catch (error) {
    next(error);
  }
};

export const createBlogPost = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { title, slug, content, tags, published } = req.body;
    const post = await BlogPost.create({ title, slug, content, tags, published });
    return res.status(201).json({ post });
  } catch (error) {
    next(error);
  }
};
