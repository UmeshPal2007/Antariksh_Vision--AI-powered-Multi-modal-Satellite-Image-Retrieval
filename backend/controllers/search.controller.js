import * as searchService from '../services/search.service.js';

export const search = async (req, res, next) => {
  try {
    const { query } = req.body;
    const userId = req.userId;

    if (!query) {
      return res.status(400).json({ error: 'Query is required' });
    }

    // Create search record if authenticated
    if (userId) {
      await searchService.createSearch(userId, query, req.body.filters);
      await searchService.addToSearchHistory(userId, query);
    }

    res.json({ success: true, message: 'Search recorded' });
  } catch (err) {
    next(err);
  }
};

export const getHistory = async (req, res, next) => {
  try {
    if (!req.userId) {
      return res.status(401).json({ error: 'Authentication required' });
    }

    const limit = parseInt(req.query.limit) || 10;
    const history = await searchService.getSearchHistory(req.userId, limit);
    res.json(history);
  } catch (err) {
    next(err);
  }
};

export const addFavorite = async (req, res, next) => {
  try {
    if (!req.userId) {
      return res.status(401).json({ error: 'Authentication required' });
    }

    const { imageId } = req.body;

    if (!imageId) {
      return res.status(400).json({ error: 'Image ID is required' });
    }

    const favorite = await searchService.saveToFavorites(req.userId, imageId);
    res.status(201).json(favorite);
  } catch (err) {
    next(err);
  }
};

export const removeFavorite = async (req, res, next) => {
  try {
    if (!req.userId) {
      return res.status(401).json({ error: 'Authentication required' });
    }

    const { imageId } = req.params;

    if (!imageId) {
      return res.status(400).json({ error: 'Image ID is required' });
    }

    await searchService.removeFromFavorites(req.userId, imageId);
    res.json({ success: true });
  } catch (err) {
    next(err);
  }
};

export const getFavorites = async (req, res, next) => {
  try {
    if (!req.userId) {
      return res.status(401).json({ error: 'Authentication required' });
    }

    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 12;
    const result = await searchService.getFavorites(req.userId, page, limit);
    res.json(result);
  } catch (err) {
    next(err);
  }
};

export const checkFavorite = async (req, res, next) => {
  try {
    if (!req.userId) {
      return res.json({ isFavorite: false });
    }

    const { imageId } = req.params;
    const isFavorite = await searchService.isFavorite(req.userId, imageId);
    res.json({ isFavorite });
  } catch (err) {
    next(err);
  }
};

export const getSearchHistoryList = async (req, res, next) => {
  try {
    if (!req.userId) {
      return res.status(401).json({ error: 'Authentication required' });
    }

    const limit = parseInt(req.query.limit) || 10;
    const history = await searchService.getSearchHistoryList(req.userId, limit);
    res.json(history);
  } catch (err) {
    next(err);
  }
};
