import { z } from 'zod';

export const searchSchema = z.object({
  query: z.string().min(1, 'Query is required'),
  sensor: z.string().optional(),
  cloudCoverMin: z.number().min(0).max(100).optional(),
  cloudCoverMax: z.number().min(0).max(100).optional(),
  landCover: z.string().optional(),
  dateFrom: z.string().optional(),
  dateTo: z.string().optional(),
  similarityMin: z.number().min(0).max(1).optional(),
  page: z.number().int().positive().optional().default(1),
  limit: z.number().int().positive().max(100).optional().default(12)
});

export const validateRequest = (schema) => {
  return (req, res, next) => {
    try {
      const validated = schema.parse(req.query);
      req.query = validated;
      next();
    } catch (err) {
      res.status(400).json({
        error: 'Validation failed',
        issues: err.errors
      });
    }
  };
};
