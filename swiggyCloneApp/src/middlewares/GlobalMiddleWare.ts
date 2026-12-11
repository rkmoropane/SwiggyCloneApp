import { Request, Response, NextFunction } from 'express';
import { validationResult } from 'express-validator';
import { Jwt } from '../utils/Jwt';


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

    static async auth(req: any, res: Response, next: NextFunction) {
        console.log('Inside auth');
        const header_auth = req.headers.authorization || "";
        const token = header_auth ? header_auth.slice(7, header_auth.length): null;
        // const authHeaderToken = header_auth.split(" ")[1];


        try {
            // Unauthorised status code if the header_auth is null
            if (!token) {
                req.errorStatus = 401;
                next(new Error('User doesn\'t exists!'));
            }
            console.log("token:", token);
            const decoded = await Jwt.jwtVerify(token);
            // console.log("decoded:", decoded);
            req.user = decoded;
            // console.log('aud:', req.user.aud);
            next();
        } catch(e) {
            // next(e);
            next(new Error('User doesn\'t exists!'));
        }

    }
}