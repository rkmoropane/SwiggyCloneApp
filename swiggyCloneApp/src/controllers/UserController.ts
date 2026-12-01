import { Request, Response, NextFunction } from 'express';
import User from '../models/User';
import { validationResult } from 'express-validator';


export class UserController {


    static signup(req: Request, res: Response, next: NextFunction) {
        // const data = [{name: "kholofelo", email: "rkmoropane@gmail.com"}];
        // // send the response
        // res.status(200).send(data); 
        // res.status(422).json({
        //         message: 'Email and password does not match',
        //         status_code: 422
        //     });
        // (req as any).errorStatus = 422
        // const error = new Error("User email or password does not match");
        // next(error);
        // query is used for get only found in params
        // res.send(req.query);

        // post method generally uses the form-data, to send data in an appropriate way
        // res.send(req.body);

        // 
        const result = validationResult(req);

        // add the data to the schema
        const name = req.body.name;
        const email = req.body.email;
        const password = req.body.password;
        if (!result.isEmpty()) {
            return res.status(400).json({ errors: result.array().map(x => x.msg) });
        };
        // if (!email) {
        //     const error = new Error('Email is required!');
        //     next(error);
        // } else if (!password) {
        //     const error = new Error('Password is required!');
        //     next(error);
        // } else if (!name) {
        //     const error = new Error('Name is required!');
        //     next(error);
        // }

        const user = new User({
            email,
            password,
            name
        });
        
        user.save().then((user) => {
            res.send(user);
        }).catch(e => {
            // const err = new Error(e);
            // next(err);

            // less code we write, the better
            next(e);
        });
    }

    static test1(req: Request, res: Response, next: NextFunction) {
        console.log("Test");
        (req as any).msg = 'This is a test';
        next();
    }

    static test2(req: Request, res: Response, next: NextFunction) {
        res.status(200).send((req as any).msg);
    }
}