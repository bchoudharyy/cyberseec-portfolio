import dotenv from 'dotenv';

dotenv.config();

export const NODE_ENV = process.env.NODE_ENV || 'development';
export const PORT = Number(process.env.PORT || 4000);
export const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/cybersecure_portfolio';
export const CLIENT_URL = process.env.CLIENT_URL || 'http://localhost:3000';
export const JWT_SECRET = process.env.JWT_SECRET || 'jwt-secret';
export const JWT_REFRESH_SECRET = process.env.JWT_REFRESH_SECRET || 'jwt-refresh-secret';
export const SMTP_HOST = process.env.SMTP_HOST || '';
export const SMTP_PORT = Number(process.env.SMTP_PORT || 587);
export const SMTP_USER = process.env.SMTP_USER || '';
export const SMTP_PASS = process.env.SMTP_PASS || '';
export const EMAIL_FROM = process.env.EMAIL_FROM || 'no-reply@cybersecure.com';
