import express from 'express';
import * as searchController from '../controllers/search.controller.js';
import { authenticate, optional } from '../middleware/auth.js';

const router = express.Router();

// Search endpoints
router.post('/', optional, searchController.search);
router.get('/history', authenticate, searchController.getHistory);
router.get('/history/list', authenticate, searchController.getSearchHistoryList);

// Favorites endpoints
router.post('/favorites', authenticate, searchController.addFavorite);
router.delete('/favorites/:imageId', authenticate, searchController.removeFavorite);
router.get('/favorites', authenticate, searchController.getFavorites);
router.get('/favorites/:imageId/check', optional, searchController.checkFavorite);

export default router;
