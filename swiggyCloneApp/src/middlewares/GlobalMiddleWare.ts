import { Request, Response, NextFunction } from 'express';
import { validationResult } from 'express-validator';


export class GlobalMiddleWare {

    static checkError(req: Request, res: Response, next: NextFunction) {
        // capture all the validation result, then capture errors
        const result = validationResult(req);

        if (!result.isEmpty()) {
            console.log("Incorrect data - validation results:", result.array()[0].msg)
            next(new Error(result.array()[0].msg));
        } else {
            next();
        }
    }
}