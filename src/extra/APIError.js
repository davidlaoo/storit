export class APIError extends Error {
    constructor(error, status = 500) {
        super(error)
        this.status = status;
    }
}