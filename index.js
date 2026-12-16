import 'dotenv/config';
import { app } from './src/app.js';
import { logger } from './src/utils/logger.js';
import { sequelize } from './src/db_config.js';
import { Status } from './src/utils/status.js';
import { APIError } from './src/extra/APIError.js';
const port = process.env.PORT || 3000

async function programa() {
    try {
        if (!process.env.JWT_SECRET)
            throw new APIError("ERROR: No se ha definido la variable de entorno JWT_SECRET")
        
        await sequelize.authenticate();
        logger(`Base de datos conectada`, Status.DATABASE);
    } catch (error) {
        logger(`ERROR: En la conexión Backend -> BBDD`, Status.SERVER, error);
    }
}

programa();

app.listen(port, () => {
    logger(`Escuchando en :${port}`);
});