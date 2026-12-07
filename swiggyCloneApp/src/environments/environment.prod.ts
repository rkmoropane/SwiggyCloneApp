import dotenv from 'dotenv';

import { Environment } from "./environment";

dotenv.config();

const { 
    MONGODB_USER,
    MONGODB_PASSWORD,  
    MONGODB_DATABASE, 
    MONGODB_CLUSTER, 
    SENDGRID_API_KEY,
    SECRET_KEY_PROD,
    GMAIL_USER,
    GMAIL_PASS,
} = process.env;

if (!MONGODB_PASSWORD) {
    throw new Error("MONGODB_PASSWORD is missing from .env");
}

if (!MONGODB_USER) {
    throw new Error("MONGODB_USER is missing from .env");
}

if (!MONGODB_DATABASE) {
    throw new Error("MONGODB_DATABASE is missing from .env");
}

if (!MONGODB_CLUSTER) {
    throw new Error("MONGODB_CLUSTER is missing from .env");
}

if (!SENDGRID_API_KEY) {
    throw new Error("SENDGRID_API_KEY is missing from .env");
}

if (!GMAIL_USER) {
    throw new Error("GMAIL_USER is missing from .env");
}
if (!GMAIL_PASS) {
    throw new Error("GMAIL_PASS is missing from .env");
}

if (!SECRET_KEY_PROD) {
    throw new Error("SECRET_KEY is missing from .env");
}

export const ProdEnvironment: Environment = {
    // db_uri: `mongodb+srv://${MONGODB_USER}:${MONGODB_PASSWORD}@${MONGODB_CLUSTER}.poflhcj.mongodb.net/${MONGODB_DATABASE}`,
    // db_uri: `mongodb+srv://${MONGODB_USER}:${MONGODB_PASSWORD}@${MONGODB_CLUSTER}.poflhcj.mongodb.net/${MONGODB_DATABASE}`,
        db_uri: `mongodb+srv://${MONGODB_USER}:${MONGODB_PASSWORD}@${MONGODB_CLUSTER}.ecpwzla.mongodb.net/${MONGODB_DATABASE}`,
    sendgrid: {
        api_key: `${SENDGRID_API_KEY}`,
        email_from: 'rkmoropane@gmail.com'
    },
    gmail_auth: {
        user: `${GMAIL_USER}`,
        pass: `${GMAIL_PASS}`
    },
    jwt_secret_key: `${SECRET_KEY_PROD}`
};