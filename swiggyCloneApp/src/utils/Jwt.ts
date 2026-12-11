import jwt from 'jsonwebtoken';

import { getEnvironmentVariables } from '../environments/environment';


export class Jwt {
    static jwtSign(payload: any, expires_in: any = '180d') {
        return jwt.sign(
                    payload,
                    getEnvironmentVariables().jwt_secret_key,
                    { expiresIn: expires_in, issuer: 'rkmoropane.com' }
                )
        };
        
    static jwtVerify(token: any): Promise<any> {
        return new Promise((resolve, reject) => {
            jwt.verify(token, getEnvironmentVariables().jwt_secret_key, (err: any, decoded: any) => {
                if (err) reject(err);
                else if (!decoded) reject(new Error('The User is not authorised!'));
                else resolve(decoded);
                });
        })
    };
}