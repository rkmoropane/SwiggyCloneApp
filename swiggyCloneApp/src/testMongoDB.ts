import mongoose from 'mongoose';
import dotenv from 'dotenv';

import { getEnvironmentVariables } from './environments/environment';

dotenv.config();

async function testConnection() {
    try {
        console.log('Testing MongoDB connection...');
        console.log(getEnvironmentVariables().db_uri);
        await mongoose.connect(getEnvironmentVariables().db_uri as string, {
            serverSelectionTimeoutMS: 10000
        });

        console.log('MongoDB connected successfully!');

        await mongoose.disconnect();

    } catch (error) {
        console.error('MongoDB connection test failed:', error);
    }
}

testConnection();