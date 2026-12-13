import { logger } from "../utils/logger.js";

export function errorHandler(err, req, res, next) {
  logger(err.message, err.status, err.stack)
  res.status(err.status || 500).json({ error: err.message || 'Error interno del servidor' });
}