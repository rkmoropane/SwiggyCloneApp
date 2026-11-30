import { Request, Response, NextFunction } from 'express';

export class UserController {


    static login(req: Request, res: Response, next: NextFunction) {
        // const data = [{name: "kholofelo", email: "rkmoropane@gmail.com"}];
        // // send the response
        // res.status(200).send(data); 
        // res.status(422).json({
        //         message: 'Email and password does not match',
        //         status_code: 422
        //     });
        (req as any).errorStatus = 422
        const error = new Error("User email or password does not match");
        next(error);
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