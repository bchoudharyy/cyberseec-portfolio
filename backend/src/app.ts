import express, { json, urlencoded } from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import helmet from 'helmet';
import morgan from 'morgan';
import csurf from 'csurf';
import routes from './routes';
import { errorHandler } from './middleware/error.middleware';
import { rateLimiter } from './middleware/rateLimiter';
import { CLIENT_URL, NODE_ENV } from './config';

const app = express();

app.use(helmet());
app.use(json({ limit: '15mb' }));
app.use(urlencoded({ extended: true }));
app.use(cookieParser());
app.use(cors({ origin: CLIENT_URL, credentials: true }));
app.use(rateLimiter);
app.use(morgan(NODE_ENV === 'production' ? 'combined' : 'dev'));
app.use(csurf({ cookie: { httpOnly: true, sameSite: 'strict', secure: NODE_ENV === 'production' } }));

app.get('/api/health', (_req, res) => res.json({ status: 'ok' }));
app.get('/api/csrf-token', (req, res) => res.json({ csrfToken: req.csrfToken() }));
app.use('/api', routes);
app.use(errorHandler);

export default app;
