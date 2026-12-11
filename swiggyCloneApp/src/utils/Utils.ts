import bcrypt from 'bcrypt';


export class Utils {

    public MAX_TOKEN_TIME = (5 * 60 * 1000);

    // create a function that wee will use in other files, that's renamed with keyword static
    static generateVerificationToken(digit: number=6) {
        const digits = '0123456789';
        let otp = '';

        for(let i = 0; i < digit; i++) {
            otp += Math.floor(Math.random() * 10);
        }

        // return parseInt(otp);
        // we have to return a string number
        return String(otp);
    }
    static encryptPassword(password: any) {
            let saltRounds = 10
            return new Promise((resolve, reject) => {
                bcrypt.hash(password, saltRounds, (err, hash) => {
                    if(err) {
                        // if there's any error simply reject it, it will go to the catch block
                        reject(err);
                    } else {
                        resolve(hash);
                    }
                });
            })
            
        }
    static comparePassword(data: {password: string, encrypt_password: string}): Promise<any> {
            let saltRounds = 10
            return new Promise((resolve, reject) => {
                bcrypt.compare(data.password, data.encrypt_password, (err, same) => {
                    if(err) {
                        // if there's any error simply reject it, it will go to the catch block
                        reject(err);
                    } else if (!same) {
                        console.log("same:", same)
                        reject(new Error('The User & Password doesn\'t match'))
                    } else {
                        console.log('Password correct!');
                        resolve(true);
                    }
                });
            })
            
        }
    
}