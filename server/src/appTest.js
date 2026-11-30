import express from 'express';
import cookieParser from 'cookie-parser';
import routes from './routes/index.js';
import { notFound } from './middlewares/notFound.js';
import { errorHandler } from './middlewares/errorHandler.js';
import { rejectOperators } from './middlewares/rejectOperators.js';

// App para los tests: sin helmet, CORS, logs ni rate limit.
const appTest = express();

// Parseo de bodies con el mismo límite que la app real
appTest.use(express.json({ limit: '10kb' }));
appTest.use(express.urlencoded({ extended: true, limit: '10kb' }));
appTest.use(cookieParser());
appTest.use(rejectOperators);

appTest.use(routes);

appTest.use(notFound);
appTest.use(errorHandler);

export default appTest;
