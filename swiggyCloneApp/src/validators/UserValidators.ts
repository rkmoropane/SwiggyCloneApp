import { body, query } from 'express-validator';
import { Request } from 'express';

import User from '../models/User';

// CORS are needed in any frontend locally 
export class UserValidators {
    static signup() {
        return [
            body('name', 'Name is required!').isString(),
            body('phone', 'Phone is required!').isString(),
            body('email', 'Email is required!').isEmail()
            .custom((email, {req}) => {
                return User.findOne({
                    email: email,
                    // type: 'user'
                }).then(user => {
                    if (user) {
                        throw new Error('User Already Exists');
                    } else {
                        return true;
                    }
                });
            }),
            body('password', 'Password is required!').isAlphanumeric()
                .isLength({ min: 8, max: 25 })
                .withMessage('Password must be between 8-25 characters!'),
            body('type', 'User role type is required!').isString(),
            body('status', 'User status is required!').isString(),
        ];
    }
    static verifyUserEmailOtp() {
        return [
            body('verification_token', 'Email verification token is required!').isNumeric(),
        ];
    }
    // static verifyUserForResendEmail() {
    //     return [
    //         query('email', 'Email is required!').isEmail(),
    //     ];
    // }
    static login() {
        // console.log("validating the login route");
        return [
            query('email', 'Email is required!').isEmail()
            .custom((email, {req}) => {
                return User.findOne({
                    email: email,
                    // type: 'user'
                }).then(user => {
                    if (user) {
                        req.user = user;
                        return true;
                    } else {
                        throw('No User Registered with such Email!');
                    }
                }).catch(e => {
                    throw new Error(e)
                });
            }),
            query('password', 'Password is required!').isAlphanumeric()
        ];
    }

    static checkResetPasswordEmail() {
        // console.log('Inside Check Reset Password Email!');
         return [
            query('email', 'Email is required!').isEmail()
            .custom((email, {req}) => {
                return User.findOne({
                    email: email
                    // type: 'user'
                }).then(user => {
                    if (user) {
                        // req.user = user;
                        // console.log('User has been found whose password needs to be changed');
                        return true;
                    } else {
                        throw('No User Registered with such Email!');
                    }
                }).catch(e => {
                    throw new Error(e)
                });
            })
        ];
    };

    static verifyResetPasswordToken() {
        return [
            query('email', 'Email is required!').isEmail(),
            query('reset_password_token', 'Reset Password Token is required!').isNumeric()
            .custom((reset_password_token, {req}) => {
                return User.findOne({
                    email: req.query?.email,
                    reset_password_token: reset_password_token,
                    reset_password_token_time: { $gt: Date.now() }
                    // type: 'user'
                }).then(user => {
                    if (user) {
                        // req.user = user;
                        // console.log('User has been found whose password needs to be changed');
                        return true;
                    } else {
                        // throw new Error('Reset password token doesn\'t exist or has expired! Please regenerate a new token...');
                        throw('Reset password token doesn\'t exist or has expired! Please regenerate a new token...');
                    }
                }).catch(e => {
                    throw new Error(e)
                })
            })
        ];
    }

    static resetPassword() {
        return [
            body('email', 'Email is required!').isEmail()
            .custom((email, {req}) => {
                return User.findOne({
                    email: email,
                    // type: 'user'
                }).then(user => {
                    if (user) {
                        req.user = user;
                        return true;
                    } else {
                        // throw new Error('No User registered with such email exists!');
                        throw('No User registered with such email exists!');
                    }
                }).catch(e => {
                    throw new Error(e)
                });
            }),
            body('new_password', 'New Password is required!')
            .isAlphanumeric()
            .isLength({ min: 8, max: 25 })
            .withMessage('Password must be between 8 and 25 characters!'),
            body('reset_password_token', 'Reset Password Token is required!').isNumeric()
            .custom((reset_password_token, {req}) => {
                if (req.user.reset_password_token==reset_password_token){
                    return true;
                } else {
                    req.errorStatus = 422;
                    // throw new Error('Reset password is invalid, please try again...');
                    throw('No User registered with such email exists!');
                }
            })
        ];
    }
    
    static verifyPhoneNumber() {
        return [
            body('phone', 'Phone is required!').isString(),
        ]
    };

    static verifyUserProfile() {
        return [
            body('phone', 'Phone is required!').isString(),
            body('email', 'Email is required!').isEmail()
            .custom((email, {req}) => {
                console.log('previous email address:', req.user.email);
                if (req.user.email == email) throw('Please provide a new unique Email Address to update the User profile!');
                return User.findOne({
                    email: email,
                    // type: 'user'
                }).then(user => {
                    if (user) {
                        // throw('A User with entered email already exists, please enter a unique email id!');
                        throw('A User with entered email already exists! please enter a unique email id!');
                    } else {
                        return true;
                    }
                }).catch(e => {
                    throw new Error(e)
                });
            }),
            body('password', 'New Password is required!')
            .isAlphanumeric()
            .isLength({ min: 8, max: 25 })
            .withMessage('Password must be between 8 and 25 characters!'),
        ]
    }
}