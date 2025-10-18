import express from "express";
import { listComments, createComment } from "../controllers/commentController.js";
import { requireAuth } from "../middleware/auth.js";
import { body } from "express-validator";
import { runValidation } from "../middleware/validate.js";

const router = express.Router();

router.get("/", listComments);
router.post("/", requireAuth, [ body("post").notEmpty(), body("content").isLength({ min: 1 }) ], runValidation, createComment);

export default router;
