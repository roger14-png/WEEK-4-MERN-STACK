import express from "express";
import { listCategories, createCategory } from "../controllers/categoryController.js";
import { requireAuth } from "../middleware/auth.js";
import { body } from "express-validator";
import { runValidation } from "../middleware/validate.js";

const router = express.Router();

router.get("/", listCategories);
router.post("/", requireAuth, [ body("name").notEmpty() ], runValidation, createCategory);

export default router;
