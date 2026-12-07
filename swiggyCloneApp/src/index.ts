require('dotenv').config();

import express from 'express';
import mongoose from 'mongoose';
import { getEnvironmentVariables } from './environments/environment';
import { Server } from './server';

// let app: express.Application = express();

let server = new Server().app;
let port = 3000;

server.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});

// const connectDB = async (): Promise<void> => {
//     try {
//         console.log(getEnvironmentVariables().db_uri);
//         await mongoose.connect(getEnvironmentVariables().db_uri, {
//             serverSelectionTimeoutMS: 15000
//         });

//         console.log('Connected to MongoDB successfully');

//     } catch (error) {
//         console.log('MongoDB connection failed:', error);
//         process.exit(1);
//     }
// };

// connectDB();


// the Post middleware that runs after all the apis function above, which is access after certain routes
server.use((req, res, next) => {
    console.log("Last Middleware");
    next();
});

