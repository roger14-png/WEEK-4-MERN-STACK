import express from 'express';
import { stats } from '../controllers/adminController.js';
import { requireAuth } from '../middleware/auth.js';

const router = express.Router();

// Protected stats endpoint - requires auth
router.get('/stats', requireAuth, stats);

export default router;
