import { Request, Response, NextFunction } from 'express';

export class UserController {


    static login(req: Request, res: Response) {
        const data = [{name: "kholofelo", email: "rkmoropane@gmail.com"}];
        // send the response
        res.status(200).send(data); 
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