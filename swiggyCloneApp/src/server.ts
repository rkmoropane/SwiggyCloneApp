import express, { Application } from 'express';
import mongoose from 'mongoose';

import { getEnvironmentVariables } from './environments/environment';
import UserRouters from './routers/UserRouters';
 

export class Server {
    public app: Application = express();

    constructor() {
        this.setConfigs();
        this.setRoutes();
    }

    setConfigs() {
        this.connectMongoDB();
    }

    async connectMongoDB() {
        try {
            // console.log(getEnvironmentVariables().db_uri);
            await mongoose.connect(getEnvironmentVariables().db_uri, {
                serverSelectionTimeoutMS: 15000
            });

            console.log('Connected to MongoDB successfully');

        } catch (error) {
            console.log('MongoDB connection failed:', error);
            process.exit(1);
        }
    };

    setRoutes() {
        this.app.use('/api/user', UserRouters);
    }
}