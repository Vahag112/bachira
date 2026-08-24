import type { NextFunction, Request, Response } from "express";


interface CustomError extends Error {
    statusCode?: number;
}

function isCustomError(err: unknown): err is CustomError {
    return (
        typeof err === 'object' &&
        err !== null &&
        'statusCode' in err &&
        typeof (err as Record<string, unknown>).statusCode === 'number'
    );
}

function hasStack(err: unknown): err is { stack: string } {
    return (
        typeof err === 'object' &&
        err !== null &&
        'stack' in err &&
        typeof (err as Record<string, unknown>).stack === 'string'
    );
}


export function notFoundHandler(req: Request, res: Response, next: NextFunction) {
    res.status(404).json({
        message: 'Route not found'
    })
}




export function mainErrorHandler(
    err: unknown,
    req: Request,
    res: Response,
    next: NextFunction
) {
    if (isCustomError(err) && err.statusCode) {
        let message: string

        switch (err.statusCode) {
            case 401:
                message = 'Unauthorized'
                break

            case 403:
                message = 'Forbidden'
                break

            case 404:
                message = 'Not found'
                break

            case 413:
                message = 'Too large'
                break

            default:
                return next(err)
        }

        return res.status(err.statusCode).json({
            message
        })
    }

    next(err)
}

export function error500handler(err: unknown, req: Request, res: Response, next: NextFunction) {
    const stackTrace = hasStack(err) ? err.stack : String(err);
    res.status(500)
    res.json({ err: stackTrace })
}



