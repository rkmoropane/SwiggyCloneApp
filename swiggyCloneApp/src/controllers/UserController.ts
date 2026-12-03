import { Request, Response, NextFunction } from 'express';

import User from '../models/User';
import { Utils } from '../utils/Utils';
import { NodeMailer } from '../utils/NodeMailer';


export class UserController {


    static async signup(req: Request, res: Response, next: NextFunction) {

        // console.log(Utils.generateVerificationToken());

        // add the data to the schema
        const name = req.body.name;
        const phone = req.body.phone;
        const email = req.body.email;
        const password = req.body.password;
        const type = req.body.type;
        const status = req.body.status;
        const verification_token = Utils.generateVerificationToken(5)

        const data = {
            email,
            verification_token,
            verification_token_time: Date.now() + new Utils().MAX_TOKEN_TIME,
            phone,
            password,
            name,
            type,
            status
        };

        try {
            let user = await new User(data).save();
            // make it asynchronous, send the data to the database while sending email at the same time
            res.send(user);
            
            // send email to user for verification
            let emailSent = await NodeMailer.sendMail({
                to: [email],
                subject: 'test',
                html: `<h1>Your Otp is ${verification_token}</h1>`
            });
            console.log('Email has been sent:', emailSent);
        } catch(e) {
            next(e);
        };
    }

    static async verify(req: Request, res: Response, next: NextFunction) {

        const verification_token = req.body.verification_token;
        const email = req.body.email;

        try {
            const user = await User.findOneAndUpdate(
                {
                    email: email,
                    verification_token: verification_token,
                    verification_token_time: {$gt: Date.now()}
                },
                {
                    // update if user object found
                    email_verified: true
                },
                {
                    // create a new document object
                    new: true
                }
            );
            if(user) {
                // send
                res.send(user);
            } else {
                throw new Error('Email Verification Token is expired! please try again...')
            }

        } catch(e) {
            next(e)
        }
    }
}