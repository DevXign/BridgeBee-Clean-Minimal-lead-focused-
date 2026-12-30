import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import { config } from './config.js';
import { connectDb, disconnectDb } from './db.js';
import { ensureUploadDir } from './services/storage.js';
import { generalApiLimiter } from './middleware/rateLimit.js';
import publicRoutes from './routes/public.js';
import adminRoutes from './routes/admin.js';

const app = express();

if (config.trustProxy) {
  app.set('trust proxy', 1);
}

app.use(
  helmet({
    crossOriginResourcePolicy: { policy: 'same-site' },
  })
);

app.use(
  cors({
    origin(origin, cb) {
      if (!origin) return cb(null, true);
      if (config.corsOrigins.includes(origin)) return cb(null, true);
      return cb(new Error('Origin not allowed by CORS'));
    },
    credentials: true,
  })
);

app.use(express.json({ limit: '1mb' }));
app.use(cookieParser());
app.use('/api', generalApiLimiter);

app.use('/api', publicRoutes);
app.use('/api/admin', adminRoutes);

app.use('/api/*', (_req, res) => {
  res.status(404).json({ error: 'Endpoint not found.' });
});

// Centralized error handler — avoid leaking stack traces in production
app.use((err, _req, res, _next) => {
  if (err?.message === 'Origin not allowed by CORS') {
    return res.status(403).json({ error: 'Cross-origin request denied.' });
  }
  if (err?.name === 'CastError') {
    return res.status(400).json({ error: 'Invalid record identifier.' });
  }
  console.error('[api:error]', err?.message || err);
  return res.status(500).json({
    error: config.isProd ? 'Unexpected server error.' : err?.message || 'Unexpected server error.',
  });
});

async function start() {
  await ensureUploadDir();
  await connectDb();
  const server = app.listen(config.port, () => {
    console.log(`[api] BridgeBee API listening on http://localhost:${config.port}`);
  });

  const shutdown = async () => {
    console.log('[api] Shutting down gracefully...');
    server.close(async () => {
      await disconnectDb();
      process.exit(0);
    });
  };
  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);
}

start();
