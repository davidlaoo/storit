import express from 'express';
import cors from 'cors';
import { requestLogger } from './middlewares/requestLogger.js'; 
export const app = express();
const router = express.Router();

// middlewares
app.use(requestLogger)
app.use(cors({
  origin: process.env.CORS_ORIGIN || '*',
  optionsSuccessStatus: 200, // some legacy browsers choke on 204
}))

// rutas
app.get('/healthcheck', (req, res) => res.json({status: 200}));