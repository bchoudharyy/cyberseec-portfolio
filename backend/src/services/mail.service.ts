import nodemailer from 'nodemailer';
import { EMAIL_FROM, SMTP_HOST, SMTP_PASS, SMTP_PORT, SMTP_USER } from '../config';
import { IMessage } from '../models/Message';

const transporter = nodemailer.createTransport({
  host: SMTP_HOST,
  port: SMTP_PORT,
  secure: SMTP_PORT === 465,
  auth: {
    user: SMTP_USER,
    pass: SMTP_PASS,
  },
});

export const sendPasswordReset = async (email: string) => {
  await transporter.sendMail({
    from: EMAIL_FROM,
    to: email,
    subject: 'Password reset request',
    text: `Use the secure portal to reset your password. If this wasn't requested, ignore this message.`,
  });
};

export const sendContactNotification = async (message: IMessage) => {
  await transporter.sendMail({
    from: EMAIL_FROM,
    to: EMAIL_FROM,
    subject: 'New contact message from portfolio',
    text: `New contact from ${message.name} <${message.email}>: ${message.message}`,
  });
};
