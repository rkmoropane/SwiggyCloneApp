import { Environment } from "./environment";

const { 
    MONGODB_USER,
    MONGODB_PASSWORD,  
    MONGODB_DATABASE, 
    MONGODB_CLUSTER, 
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

export const ProdEnvironment: Environment = {
    db_uri: `mongodb+srv://${MONGODB_USER}:${MONGODB_PASSWORD}@${MONGODB_CLUSTER}.poflhcj.mongodb.net/${MONGODB_DATABASE}`
};