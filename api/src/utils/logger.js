import { createRequire } from "module";
import chalk from 'chalk';

const require = createRequire(import.meta.url);
const Status = require('./status')

export function logger(message, codigo = Status.SERVER) {
    let tipo;
    
    switch (codigo) {
        case Status.SERVER:
            tipo = chalk.green('[BACKEND]')
            break;
        case Status.FRONTEND:
            tipo = chalk.magenta('[FRONTEND]')
            break;
        case Status.DATABASE:
            tipo = chalk.cyan('[DATABASE]')
            break;
        case Status.ERROR:
            tipo = chalk.red('[ERROR]')
            break;
    }

    console.log(`${tipo} `, {"message": message});
}