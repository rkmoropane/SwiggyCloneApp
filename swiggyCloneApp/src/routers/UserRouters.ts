import { Router } from "express";
import { UserController } from "../controllers/UserController";
import { body, validationResult } from 'express-validator';

import { UserValidators } from "../validators/UserValidators";
import { GlobalMiddleWare } from "../middlewares/GlobalMiddleWare";

class UserRouter {
    public router: Router;

    constructor() {
        this.router = Router();
        this.getRouters();
        this.postRouters();
        this.patchRouters();
        this.putRouters();
        this.deleteRouters();
    }

    getRouters() {
        // // This is how you can have nested middleware
        this.router.get('/send/verification/email', GlobalMiddleWare.auth, UserController.resendVerificationEmail);
        this.router.get('/login', UserValidators.login(), GlobalMiddleWare.checkError, UserController.login);
        this.router.get('/send/reset/password/token', UserValidators.checkResetPasswordEmail(), GlobalMiddleWare.checkError, UserController.sendResetPasswordOtp);
        this.router.get('/verify/reset/password/token', UserValidators.verifyResetPasswordToken(), GlobalMiddleWare.checkError, UserController.verifyResetPasswordToken);
        this.router.get('/profile', GlobalMiddleWare.auth, UserController.profile);
    }
    postRouters() {
        // notice that the body didn't get sent to the response because we need to install one package that works with this.
        // Take a note we are calling a function signup from UseValidators and the other we are passing the sign up function from UserController
        this.router.post('/signup', UserValidators.signup(), GlobalMiddleWare.checkError, UserController.signup);
    }
    patchRouters() {
        this.router.patch('/reset/password', UserValidators.resetPassword(), GlobalMiddleWare.checkError, UserController.resetPassword);
        this.router.patch('/verify/email/token', UserValidators.verifyUserEmailOtp(), GlobalMiddleWare.auth, GlobalMiddleWare.checkError, UserController.verifyUserEmailOtp);
        this.router.patch('/update/phone', UserValidators.verifyPhoneNumber(), GlobalMiddleWare.auth, GlobalMiddleWare.checkError, UserController.updatePhoneNumber);
        this.router.patch('/update/profile', UserValidators.verifyUserProfile(), GlobalMiddleWare.auth, GlobalMiddleWare.checkError, UserController.updateUserProfile);
    }
    putRouters() {
        
    }
    deleteRouters() {
        
    }

}

export default new UserRouter().router;
