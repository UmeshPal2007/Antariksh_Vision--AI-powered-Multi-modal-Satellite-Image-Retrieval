import * as analyticsService from '../services/analytics.service.js';

export const getMetrics = async (req, res, next) => {
  try {
    const metrics = await analyticsService.getSystemMetrics();
    res.json(metrics);
  } catch (err) {
    next(err);
  }
};

export const getAnalyticsPeriod = async (req, res, next) => {
  try {
    const period = req.query.period || 'daily';
    const days = parseInt(req.query.days) || 30;
    const analytics = await analyticsService.getAnalyticsPeriod(period, days);
    res.json(analytics);
  } catch (err) {
    next(err);
  }
};

export const getSearchMetrics = async (req, res, next) => {
  try {
    const metrics = await analyticsService.getSearchMetrics();
    res.json(metrics);
  } catch (err) {
    next(err);
  }
};

export const getImageMetrics = async (req, res, next) => {
  try {
    const metrics = await analyticsService.getImageMetrics();
    res.json(metrics);
  } catch (err) {
    next(err);
  }
};

export const getPerformanceMetrics = async (req, res, next) => {
  try {
    const metrics = await analyticsService.getPerformanceMetrics();
    res.json(metrics);
  } catch (err) {
    next(err);
  }
};

export const getUserMetrics = async (req, res, next) => {
  try {
    if (!req.userId) {
      return res.status(401).json({ error: 'Authentication required' });
    }

    const metrics = await analyticsService.getUserMetrics(req.userId);
    res.json(metrics);
  } catch (err) {
    next(err);
  }
};
