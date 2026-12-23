import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';

import { env, isProd } from './config/env.js';
import contactRoutes from './routes/contactRoutes.js';
import { notFound, errorHandler } from './middleware/errorHandler.js';

const app = express();

// ---------------------------
// Security & middleware
// ---------------------------
app.use(helmet());

app.use(
  cors({
    origin: env.clientUrl === '*' ? true : env.clientUrl.split(',').map((s) => s.trim()),
    credentials: false,
  })
);

app.use(express.json({ limit: '100kb' }));
app.use(express.urlencoded({ extended: true }));

if (!isProd) {
  app.use(morgan('dev'));
} else {
  app.use(morgan('combined'));
}

// ---------------------------
// Health check
// ---------------------------
app.get('/api/health', (_req, res) => {
  res.json({
    success: true,
    service: 'ACE SOLUTION API',
    status: 'ok',
    time: new Date().toISOString(),
  });
});

app.get('/', (_req, res) => {
  res.json({
    success: true,
    service: 'ACE SOLUTION API',
    status: 'online',
  });
});

// ---------------------------
// Routes
// ---------------------------
app.use('/api/contact', contactRoutes);

// ---------------------------
// 404 + error handling
// ---------------------------
app.use(notFound);
app.use(errorHandler);

export default app;

