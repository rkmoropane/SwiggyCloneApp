import { body, query } from 'express-validator';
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
    static verifyUserEmail() {
        return [
            body('verification_token', 'Email verification token is required!').isNumeric(),
            body('email', 'Email is required!').isEmail(),
        ];
    }
    static verifyUserForResendEmail() {
        return [
            query('email', 'Email is required!').isEmail(),
        ];
    }
    static login() {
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
        
}