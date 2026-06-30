import express from 'express';
import * as analyticsController from '../controllers/analytics.controller.js';
import { authenticate, optional } from '../middleware/auth.js';

const router = express.Router();

// Public analytics
router.get('/metrics', analyticsController.getMetrics);
router.get('/period', analyticsController.getAnalyticsPeriod);
router.get('/search', analyticsController.getSearchMetrics);
router.get('/images', analyticsController.getImageMetrics);
router.get('/performance', analyticsController.getPerformanceMetrics);

// User analytics (authenticated)
router.get('/user', authenticate, analyticsController.getUserMetrics);

export default router;
