import express from "express";
import { listPosts, getPost, createPost, updatePost, deletePost } from "../controllers/postController.js";
import { requireAuth } from "../middleware/auth.js";
import { upload } from "../utils/upload.js";
import { body } from "express-validator";
import { runValidation } from "../middleware/validate.js";

const router = express.Router();

router.get("/", listPosts);
router.get("/:id", getPost);

router.post("/",
  requireAuth,
  upload.single("featuredImage"),
  [
    body("title").isLength({ min: 3 }),
    body("content").isLength({ min: 10 })
  ],
  runValidation,
  createPost
);

router.put("/:id",
  requireAuth,
  upload.single("featuredImage"),
  updatePost
);

router.delete("/:id", requireAuth, deletePost);

export default router;
