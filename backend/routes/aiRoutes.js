import express from 'express';
import rateLimit from 'express-rate-limit';
import { protect } from '../middleware/auth.js';
import { studyAssistant } from '../controllers/aiController.js';

const router = express.Router();

// Per-user rate limit: 10 requests/minute
const perUserLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  keyGenerator: (req) => req.user?._id?.toString() || req.ip,
  handler: (req, res) => res.status(429).json({ message: 'Too many AI requests, please slow down.' })
});

router.post('/study-assistant', protect, perUserLimiter, studyAssistant);

export default router;
