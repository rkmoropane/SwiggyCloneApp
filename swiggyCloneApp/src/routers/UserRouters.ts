import { Router } from "express";
import { UserController } from "../controllers/UserController";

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
        this.router.get('/login', UserController.login);
        // notice that the body didn't get sent to the response because we need to install one package that works with this.
        this.router.post('/login', UserController.login);

        // This is how you can have nested middleware
        this.router.get('/test', UserController.login, UserController.test1, UserController.test2);
    }
    postRouters() {
         
    }
    patchRouters() {
        
    }
    putRouters() {
        
    }
    deleteRouters() {
        
    }

}

export default new UserRouter().router;
