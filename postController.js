import Post from "../models/Post.js";
import slugify from "slugify";

// GET /api/posts?search=&page=1&limit=10&category=...
export const listPosts = async (req, res, next) => {
  try {
    const { page = 1, limit = 10, search = "", category } = req.query;
    const query = {};
    if (search) query.$or = [
      { title: { $regex: search, $options: "i" } },
      { content: { $regex: search, $options: "i" } }
    ];
    if (category) query.categories = category;
    const skip = (page - 1) * limit;
    const [items, total] = await Promise.all([
      Post.find(query).populate("author", "name").populate("categories").sort({ createdAt: -1 }).skip(skip).limit(Number(limit)),
      Post.countDocuments(query)
    ]);
    res.json({ items, total, page: Number(page), pages: Math.ceil(total/limit) });
  } catch (err) { next(err); }
};

export const getPost = async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id).populate("author", "name email").populate("categories");
    if (!post) return res.status(404).json({ message: "Post not found" });
    res.json(post);
  } catch (err) { next(err); }
};

export const createPost = async (req, res, next) => {
  try {
    const { title, content, categories = [] } = req.body;
    const featuredImage = req.file ? `/uploads/${req.file.filename}` : undefined;
    const slug = slugify(title, { lower: true, strict: true }) + "-" + Date.now().toString().slice(-4);
    const post = await Post.create({
      title, slug, content, author: req.user._id, categories, featuredImage
    });
    res.status(201).json(post);
  } catch (err) { next(err); }
};

export const updatePost = async (req, res, next) => {
  try {
    const update = { ...req.body };
    if (req.file) update.featuredImage = `/uploads/${req.file.filename}`;
    const post = await Post.findByIdAndUpdate(req.params.id, update, { new: true });
    if (!post) return res.status(404).json({ message: "Post not found" });
    res.json(post);
  } catch (err) { next(err); }
};

export const deletePost = async (req, res, next) => {
  try {
    const post = await Post.findByIdAndDelete(req.params.id);
    if (!post) return res.status(404).json({ message: "Post not found" });
    res.json({ message: "Deleted" });
  } catch (err) { next(err); }
};
