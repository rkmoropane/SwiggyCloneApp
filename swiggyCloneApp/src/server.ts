import express, { Application, Request, Response, NextFunction } from 'express';
import mongoose from 'mongoose';
import bodyParser from 'body-parser';
import cors from 'cors';

import { getEnvironmentVariables } from './environments/environment';
import UserRouters from './routers/UserRouters';
 

export class Server {
    public app: Application = express();

    constructor() {
        this.setConfigs();
        this.setRoutes();
        // This error handler needs to be put after all the routes, happens only if there's error from setRoutes
        this.error404Handler();

        // Function that handles all the errors from UserControllers
        // Handles application errors
        this.handlerErrors();
    }

    setConfigs() {
        this.connectMongoDB();
        this.configureBodyParser();
        this.allowCors();
    }

    async connectMongoDB() {
        try {
            // console.log(getEnvironmentVariables().db_uri);
            await mongoose.connect(getEnvironmentVariables().db_uri, {
                serverSelectionTimeoutMS: 15000
            });

            console.log('Connected to MongoDB successfully!');

        } catch (error) {
            console.log('MongoDB connection failed:', error);
            process.exit(1);
        }
    };

    configureBodyParser() {
        // we are not passing the file as a data, that's why we do not need to use form-data, instead we use urlencoded body data
        this.app.use(bodyParser.urlencoded({
            extended: true
        }));
        this.app.use(bodyParser.json());
    };
    allowCors() {
        this.app.use(cors());
    }

    setRoutes() {
        this.app.use('/api/user', UserRouters);
    };
    error404Handler() {
        this.app.use((req, res) => {
            res.status(404).json({
                message: 'Not Found',
                status_code: 404
            });
        })
    };
    handlerErrors() {
        this.app.use((error: Error, req: any, res: Response, next: NextFunction) => {
            const errorStatus = req.errorStatus || 500;
            res.status(errorStatus).json({
                message: error.message || 'Something went wrong. Please try again!',
                status_code: errorStatus
            });
        })
    };
}