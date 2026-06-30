import * as imageService from '../services/image.service.js';

export const getAllImages = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 12;
    const result = await imageService.getAllImages(page, limit);
    res.json(result);
  } catch (err) {
    next(err);
  }
};

export const getImageById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const image = await imageService.getImageById(id);
    res.json(image);
  } catch (err) {
    next(err);
  }
};

export const searchImages = async (req, res, next) => {
  try {
    const result = await imageService.searchImages(req.query);
    res.json(result);
  } catch (err) {
    next(err);
  }
};

export const getSensors = async (req, res, next) => {
  try {
    const sensors = await imageService.getSatelliteSensors();
    res.json({ sensors });
  } catch (err) {
    next(err);
  }
};

export const getLandCovers = async (req, res, next) => {
  try {
    const landCovers = await imageService.getLandCoverTypes();
    res.json({ landCovers });
  } catch (err) {
    next(err);
  }
};

export const getStatistics = async (req, res, next) => {
  try {
    const stats = await imageService.getImageStatistics();
    res.json(stats);
  } catch (err) {
    next(err);
  }
};
