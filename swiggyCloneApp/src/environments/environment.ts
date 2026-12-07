import { Interface } from "node:readline";
import { DevEnvironment } from "./environment.dev";
import { ProdEnvironment } from "./environment.prod";
import dotenv from 'dotenv';

dotenv.config();

export interface Environment {
    db_uri: string,
    jwt_secret_key: string,
    // it's an option, it's not required to be passed
    // sendgrid email account
    sendgrid: {
        api_key?: string,
        email_from?: string,
    },
    // gmail_auth is an option, even if you don't pass it up it won't give give any errors
    gmail_auth?: {
        user: string,
        pass:string,
    }
}

export function getEnvironmentVariables() {
    const { NODE_ENV } = process.env;

    if(NODE_ENV && NODE_ENV == 'production') {
        return ProdEnvironment;
    }
    return DevEnvironment;
};
