import { Sequelize, Op, Model, DataTypes } from 'sequelize';
import { logger } from './utils/logger.js';
import { Status } from './utils/status.js';

export const sequelize = new Sequelize(process.env.DB_DATABASE || 'storit', process.env.DB_USER || 'administrador', process.env.DB_PASSWORD || 'password_ejemplo', {
  host: process.env.DB_HOST || '127.0.0.1',
  port: process.env.DB_PORT || 3306,
  dialect: 'mariadb',
  logging: (message) => logger(message, Status.DATABASE), 
});