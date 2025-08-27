import nodemailer from 'nodemailer'

// console.log("reahig here: ", process.env.SENDER_EMAIL);
export const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.SENDER_EMAIL,
        pass: process.env.SENDER_PASSWORD,
    },
});