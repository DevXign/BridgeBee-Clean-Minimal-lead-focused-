import mongoose from 'mongoose';
import { config } from './config.js';

mongoose.set('strictQuery', true);

let connected = false;

export async function connectDb() {
  if (!config.mongodbUri) {
    console.warn('[db] MONGODB_URI is not set. API will run in degraded mode (no persistence).');
    return false;
  }

  try {
    await mongoose.connect(config.mongodbUri, {
      serverSelectionTimeoutMS: 5000,
    });
    connected = true;
    console.log('[db] Connected to MongoDB.');
    return true;
  } catch (err) {
    connected = false;
    console.error('[db] Connection failed:', err.message);
    return false;
  }
}

export function isDbConnected() {
  return connected && mongoose.connection.readyState === 1;
}

export async function disconnectDb() {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.disconnect();
  }
  connected = false;
}
