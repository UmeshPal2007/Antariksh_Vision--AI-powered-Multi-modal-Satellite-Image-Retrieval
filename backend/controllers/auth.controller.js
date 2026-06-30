import * as authService from '../services/auth.service.js';

export const register = async (req, res, next) => {
  try {
    const { email, username, password } = req.body;
    const result = await authService.registerUser(email, username, password);
    res.status(201).json(result);
  } catch (err) {
    next(err);
  }
};

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const result = await authService.loginUser(email, password);
    res.json(result);
  } catch (err) {
    next(err);
  }
};

export const getProfile = async (req, res, next) => {
  try {
    const user = await authService.getUserById(req.userId);
    res.json(user);
  } catch (err) {
    next(err);
  }
};
