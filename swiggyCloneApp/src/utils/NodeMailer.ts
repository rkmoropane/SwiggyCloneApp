import { getEnvironmentData } from 'node:worker_threads';
import nodemailer from 'nodemailer';
import nodemailerSendgrid from 'nodemailer-sendgrid';
import { getEnvironmentVariables } from '../environments/environment';

export class NodeMailer {

    static initiateTransport() {

        const gmailAuth = getEnvironmentVariables().gmail_auth!;
        const sendGridAPI = getEnvironmentVariables().sendgrid.api_key! || '';
        return nodemailer.createTransport(
            // nodemailerSendgrid(
            //     {
            //         apiKey: sendGridAPI
            //     }
            // )

            //use gmail SMTP server
            {            
                service: 'gmail',
                auth: {
                    user: gmailAuth.user,
                    pass: gmailAuth.pass
                }
            }
            // You need to allow less secure applications, enable it
            // Note: https://myaccount.google.com/lesssecureapps
        );
    }

    static sendMail(data: {to: [string], subject: string, html: string}) {
        const sendGridEmailFrom = getEnvironmentVariables().sendgrid.email_from! || '';
        const gmailAuth = getEnvironmentVariables().gmail_auth!;

        return NodeMailer.initiateTransport().sendMail(
            {
                // from: sendGridEmailFrom,
                from: gmailAuth.user,
                to: data.to,
                subject: data.subject,
                html: data.html
            }
        );
    }
}

