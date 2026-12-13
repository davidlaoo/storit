import chalk from 'chalk';
import { Status } from './status.js';

export function logger(message, codigo = Status.SERVER, extra) {
    let tipo;

    switch (codigo) {
        case Status.SERVER:
            tipo = chalk.green('[BACKEND]');
            break;
        case Status.FRONTEND:
            tipo = chalk.magenta('[FRONTEND]');
            break;
        case Status.DATABASE:
            tipo = chalk.cyan('[DATABASE]');
            break;
    }

    if (extra)
        console.log(`${tipo}`, JSON.stringify({"message": message, extra: extra}));
    else
        console.log(`${tipo}`, JSON.stringify({"message": message}));
}