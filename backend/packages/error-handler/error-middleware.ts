import { Request, Response, NextFunction } from "express";
import { AppError } from './index';

export const errorMiddleware = (err: unknown, req: Request, res: Response, next: NextFunction): void => {
    if (err instanceof AppError) {
        console.log(`Error ${req.method} ${req.url}: ${err.message}`);
        res.status(err.statusCode).json({
            status: "error",
            message: err.message,
            ...(err.details && { details: err.details })
        });
        return; 
    }

    console.log("Unhandled Error: ", err);

    res.status(500).json({
        error: "Something went wrong, please try again!"
    });
};
