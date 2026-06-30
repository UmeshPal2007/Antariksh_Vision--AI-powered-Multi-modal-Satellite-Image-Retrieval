import express from 'express';
import * as imageController from '../controllers/image.controller.js';
import { optional } from '../middleware/auth.js';

const router = express.Router();

// Public endpoints
router.get('/', optional, imageController.getAllImages);
router.get('/search', optional, imageController.searchImages);
router.get('/statistics', imageController.getStatistics);
router.get('/sensors', imageController.getSensors);
router.get('/land-covers', imageController.getLandCovers);
router.get('/:id', optional, imageController.getImageById);

export default router;
