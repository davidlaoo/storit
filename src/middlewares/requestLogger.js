import { Status } from '../utils/status.js';
import { logger } from '../utils/logger.js';

export function requestLogger(req, res, next) {
    if (req.url != '/healthcheck')
        logger(`${req.method} ${req.url}`, Status.SERVER);
        next();
}