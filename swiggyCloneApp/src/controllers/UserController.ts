import { Request, Response, NextFunction } from 'express';

import User from '../models/User';
import { Utils } from '../utils/Utils';
import { NodeMailer } from '../utils/NodeMailer';
import { Jwt } from '../utils/Jwt';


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
        const verification_token = Utils.generateVerificationToken(5);

        try {
            const hash = await Utils.encryptPassword(password);
    
            const data = {
                email,
                verification_token,
                verification_token_time: Date.now() + new Utils().MAX_TOKEN_TIME,
                phone,
                password: hash,
                name,
                type,
                status
            };
            let user = await new User(data).save();
            
            const payload = {
                // user_id: user._id,
                aud: user._id,
                email: user.email,

            };
            const token = Jwt.jwtSign(payload);
            // make it asynchronous, send the data to the database while sending email at the same time
            res.json({
                token: token,
                user: user
            });
            
            // send email to user for verification
            let emailSent = await NodeMailer.sendMail({
                to: [user.email],
                subject: 'Send email verification',
                html: `<h1>Your Otp is ${verification_token}</h1>`
            });
            console.log('Email has been sent:', emailSent);
        } catch(e) {
            next(e);
        };
    }

    static async verifyUserEmailOtp(req: any, res: Response, next: NextFunction) {

        const verification_token = req.body.verification_token;
        const email = req.user.email;

        try {
            const user = await User.findOneAndUpdate(
                {
                    email: email,
                    verification_token: verification_token,
                    verification_token_time: {$gt: Date.now()}
                },
                {
                    // update if user object found
                    email_verified: true,
                    updated_at: new Date(),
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
                throw new Error('Wrong Opt or Email Verification Token is expired! please try again...')
            }

        } catch(e) {
            next(e)
        }
    }

    static async resendVerificationEmail(req: any, res: Response, next: NextFunction) {
        // res.send(req.user);
        const verification_token = Utils.generateVerificationToken();
        const email: any = req.user.email;
        console.log('Email:', email);

        try {
            const user = await User.findOneAndUpdate(
                { email: email },
                {
                    // update if user object found
                    // email_verified: true
                    updated_at: new Date(),
                    verification_token: verification_token,
                    verification_token_time: Date.now() + new Utils().MAX_TOKEN_TIME
                }
            );
            if(user) {
                res.json({success: true})
                // send email to user for verification
                let emailSent = await NodeMailer.sendMail({
                    to: [user.email],
                    subject: 'Resend email verificaton',
                    html: `<h1>Your Otp is ${verification_token}</h1>`
                });
                console.log('Email has been sent:', emailSent);
                
            } else {
                throw new Error('User doesn\'t exist')
            }

        } catch(e) {
            next(e)
        }
    }

    static async login(req: any, res: Response, next: NextFunction) {
        const user = req.user;
        const password = req.query.password;
        // const encrypt_password = user.password;
        const data = {
            password: password,
            encrypt_password: user.password
        };

        try {
            console.log('Inside the try catch... method.');
            await Utils.comparePassword(data);
            const payload = {
                // user_id: user._id,
                aud: user._id,
                email: user.email,

            };
            const token = Jwt.jwtSign(payload);

            // make it asynchronous, send the data to the database while sending email at the same time
            console.log('Sending user and token');
            res.json({
                token: token,
                user: user
            });
        } catch(e) {
            next(e);
        }
        // res.send(req.user);
    }

    static async sendResetPasswordOtp(req: Request, res: Response, next: NextFunction) {
        // res.send(req.user);
        const reset_password_token = Utils.generateVerificationToken();
        const email: any = req.query.email;
        // console.log('Email:', email);
        
        try {
            const user = await User.findOneAndUpdate(
                { email: email },
                {
                    // update if user object found
                    // email_verified: true
                    updated_at: new Date(),
                    reset_password_token: reset_password_token,
                    reset_password_token_time: Date.now() + new Utils().MAX_TOKEN_TIME
                },
                { new: true }
            );
            if(user) {
                res.json({success: true})
                console.log('Send Email Reset Password OTP!');
                // send email to user for verification
                let emailSent = await NodeMailer.sendMail({
                    to: [user.email],
                    subject: 'Reset passsword email verificaton',
                    html: `<h1>Your Otp is ${reset_password_token}</h1>`
                });
                console.log('Email has been sent:', emailSent);
            } else {
                throw new Error('User doesn\'t exist')
            }

        } catch(e) {
            next(e)
        }
    };

    static verifyResetPasswordToken(req: Request, res: Response, next: NextFunction) {
        res.json({success: true});
    };

    static async resetPassword(req: any, res: Response, next: NextFunction) {
        const user = req.user;
        const new_password = req.body.new_password;
        
        try {
            const encryptedPassword = await Utils.encryptPassword(new_password);
            // console.log('Encrypted password:', encryptedPassword);
            // console.log('Password type:', typeof encryptedPassword);
            const updatedUser = await User.findByIdAndUpdate(
                user._id,
                {
                    // update if user object found
                    // email_verified: true
                    updated_at: new Date(),
                    password: encryptedPassword
                },
                { new: true }
            );
            if(updatedUser) {
                // console
                res.json(updatedUser);
                console.log('Reset Password Successful. User updated successful!');
            } else {
                throw new Error('User doesn\'t exist')
            }

        } catch(e) {
            next(e)
        }
    };

    static async profile(req: any, res: Response, next: NextFunction) {
        const user = req.user;
        
        try {

            const profile = await User.findById(user.aud);
            console.log("profile:", profile);
            if(profile) {
                // console
                res.json(profile);
                console.log('User Profile send!');
            } else {
                throw new Error('User doesn\'t exist')
            }

        } catch(e) {
            next(e)
        } 
        
    }

    static async updatePhoneNumber(req: any, res: Response, next: NextFunction) {
        const user = req.user;
        const phone = req.body.phone;

        try {
            const userData = await User.findByIdAndUpdate(
                user.aud,
                { 
                    phone: phone,  
                    updated_at: Date.now()
                },
                { new: true }
            )
            res.send(userData);
        } catch(e) {
            next(e);
        }
    }
    static async updateUserProfile(req: any, res: Response, next: NextFunction) {
        const user = req.user;
        const phone = req.body.phone;
        const new_email = req.body.email;
        const plainPassword = req.body.password;
        const verification_token = Utils.generateVerificationToken(5);


        try {
            const userData = await User.findById(user.aud);
            if (!userData) {
                throw new Error("User doesn't exist!");
            }
            const same = await Utils.comparePassword({
                password: plainPassword,
                encrypt_password: userData.password
            });

            const updatedUser = await User.findByIdAndUpdate(
                user.aud,
                {
                    phone: phone,
                    email: new_email,
                    email_verified: false,
                    verification_token,
                    verification_token_time: Date.now() + new Utils().MAX_TOKEN_TIME,
                    updated_at: Date.now()
                },
                { new: true }
            );
            const updatedUserEmail = updatedUser?.email || "";
            const payload = {
                // user_id: user._id,
                aud: user.aud,
                email: updatedUserEmail,

            };
            const token = Jwt.jwtSign(payload);
            // send email to user for updated email verification
            res.json({
                token: token,
                user: updatedUser
            });
            
            // send email to user for verification
            let emailSent = await NodeMailer.sendMail({
                to: [updatedUserEmail],
                subject: 'Email verification',
                html: `<h1>Your Otp is ${verification_token}</h1>`
            });
            console.log('Email has been sent:', emailSent);

            // res.send(userData);
        } catch(e) {
            next(e);
        }
    }
}