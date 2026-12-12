const express = require('express')
const app = express()
const router = express.Router();
var cors = require('cors');

// importamos
const { requestLogger } = require('./middlewares/requestLogger')

// middlewares
app.use(requestLogger)
app.use(cors({
  origin: process.env.CORS_ORIGIN || 'http://127.0.0.1',
  optionsSuccessStatus: 200, // some legacy browsers choke on 204
}))

// rutas
app.get('/healthcheck', (req, res) => res.json({status: 200}));

module.exports = { app };