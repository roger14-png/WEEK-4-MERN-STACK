import Post from '../models/Post.js';
import Comment from '../models/Comment.js';
import Category from '../models/Category.js';
import User from '../models/User.js';

export const stats = async (req, res, next) => {
  try {
    const [posts, comments, categories, users] = await Promise.all([
      Post.countDocuments(),
      Comment.countDocuments(),
      Category.countDocuments(),
      User.countDocuments()
    ]);
    res.json({ posts, comments, categories, users });
  } catch (err) { next(err); }
};
