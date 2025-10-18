import Comment from '../models/Comment.js';

export const listComments = async (req, res, next) => {
  try {
    const { post } = req.query;
    const q = {};
    if (post) q.post = post;
    const items = await Comment.find(q).populate('author', 'name').sort({ createdAt: -1 });
    res.json(items);
  } catch (err) { next(err); }
};

export const createComment = async (req, res, next) => {
  try {
    const { post, content } = req.body;
    const comment = await Comment.create({ post, content, author: req.user._id });
    await comment.populate('author', 'name');
    res.status(201).json(comment);
  } catch (err) { next(err); }
};
