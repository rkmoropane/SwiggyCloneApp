import { Request, Response, NextFunction } from 'express';
import User from '../models/User';
import { validationResult } from 'express-validator';


export class UserController {


    static async signup(req: Request, res: Response, next: NextFunction) {
        // capture all the validation result, then capture errors
        const result = validationResult(req);

        // add the data to the schema
        const name = req.body.name;
        const phone = req.body.phone;
        const email = req.body.email;
        const password = req.body.password;
        const type = req.body.type;
        const status = req.body.status;
        if (!result.isEmpty()) {
            console.log("Incorrect data - validation results:", result.array()[0].msg)
            next(new Error(result.array()[0].msg));
        };
        const data = {
            email,
            phone,
            password,
            name,
            type,
            status
        };

        try {
            let user = await new User(data).save();
            res.send(user)
        } catch(e) {
            next(e);
        };
    }
}