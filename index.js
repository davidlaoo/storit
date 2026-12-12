import 'dotenv/config';
import { app } from './src/app.js';
import { logger } from './src/utils/logger.js';
import { sequelize } from './src/db_config.js';
import { Status } from './src/utils/status.js';
const port = process.env.PORT || 3000

async function programa() {
    try {
        await sequelize.authenticate();
        logger(`Base de datos conectada`, Status.DATABASE);
    } catch (error) {
        logger(`En la conexión Backend -> BBDD: ${error} `, Status.ERROR);
    }
}

programa();

app.listen(port, () => {
    logger(`Escuchando en :${port}`);
});