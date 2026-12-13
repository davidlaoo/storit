import express from 'express';
import cors from 'cors';
import { requestLogger } from './middlewares/requestLogger.js'; 
import { errorHandler } from './middlewares/errorHandler.js';
import { APIError } from './extra/APIError.js';
export const app = express();
const router = express.Router();

// Middlewares
app.use(requestLogger)
app.use(cors({
  origin: process.env.CORS_ORIGIN || '*',
  optionsSuccessStatus: 200
}))

/// ENDPOINTS DIRECTOS ///
app.get('/healthcheck', (req, res, next) => {
  try { res.json({status: 200}) } catch (error) { next(error) }
});

/// RUTAS ///
// No hay nada por ahora

// Si nada ha coincidido, tenemos un error que manejar
app.use(errorHandler);