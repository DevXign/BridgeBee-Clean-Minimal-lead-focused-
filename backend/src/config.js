import dotenv from 'dotenv';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const backendRoot = path.resolve(__dirname, '..');

const nodeEnv = process.env.NODE_ENV || 'development';
const isProd = nodeEnv === 'production';

const jwtSecret =
  process.env.JWT_SECRET ||
  (isProd ? '' : 'dev-only-insecure-secret-change-in-production-bridgebee');

if (isProd && (!jwtSecret || jwtSecret.length < 32)) {
  throw new Error('JWT_SECRET must be set to at least 32 characters in production.');
}

const corsOrigins = (process.env.CORS_ORIGINS || 'http://localhost:3000')
  .split(',')
  .map((s) => s.trim())
  .filter(Boolean);

const uploadDirEnv = process.env.PRIVATE_UPLOAD_DIR || './private_uploads';
const privateUploadDir = path.isAbsolute(uploadDirEnv)
  ? uploadDirEnv
  : path.resolve(backendRoot, uploadDirEnv);

const maxResumeSizeMb = Number(process.env.MAX_RESUME_SIZE_MB || 5);

export const config = {
  nodeEnv,
  isProd,
  port: Number(process.env.PORT || 5000),
  trustProxy: process.env.TRUST_PROXY === 'true',
  mongodbUri: process.env.MONGODB_URI || '',
  corsOrigins,
  jwtSecret,
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '7d',
  cookieName: 'bb_admin_session',
  adminSeed: {
    email: (process.env.ADMIN_EMAIL || 'admin@bridgebee.com').toLowerCase().trim(),
    password: process.env.ADMIN_PASSWORD || '',
    name: process.env.ADMIN_NAME || 'BridgeBee Admin',
  },
  privateUploadDir,
  maxResumeBytes: Math.max(1, maxResumeSizeMb) * 1024 * 1024,
  smtp: {
    host: process.env.SMTP_HOST || '',
    port: Number(process.env.SMTP_PORT || 587),
    secure: process.env.SMTP_SECURE === 'true',
    user: process.env.SMTP_USER || '',
    pass: process.env.SMTP_PASS || '',
    from: process.env.SMTP_FROM || 'BridgeBee <no-reply@bridgebee.com>',
    alertTo: process.env.ALERT_TO_EMAIL || 'info@BridgeBee.com',
  },
};
