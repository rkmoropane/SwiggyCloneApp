import { Interface } from "node:readline";
import { DevEnvironment } from "./environment.dev";
import { ProdEnvironment } from "./environment.prod";

export interface Environment {
    db_uri: string
}

export function getEnvironmentVariables() {
    const { NODE_ENV } = process.env;

    if(NODE_ENV && NODE_ENV == 'production') {
        return ProdEnvironment;
    }
    return DevEnvironment;
};
