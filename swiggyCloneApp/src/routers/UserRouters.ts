import { Router } from "express";
import { UserController } from "../controllers/UserController";
import { body, validationResult } from 'express-validator';

import { UserValidators } from "../validators/UserValidators";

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
        // use params to send data from a get api
        // this.router.get('/signup', UserController.signup);


        // // This is how you can have nested middleware
        // this.router.get('/test', UserController.signup, UserController.test1, UserController.test2);
    }
    postRouters() {
        // notice that the body didn't get sent to the response because we need to install one package that works with this.
        // Take a note we are calling a function signup from UseValidators and the other we are passing the sign up function from UserController
        this.router.post('/signup', UserValidators.signup(), UserController.signup);
    }
    patchRouters() {
        
    }
    putRouters() {
        
    }
    deleteRouters() {
        
    }

}

export default new UserRouter().router;
