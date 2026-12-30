import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import { config } from '../config.js';

export async function ensureUploadDir() {
  await fs.mkdir(config.privateUploadDir, { recursive: true, mode: 0o700 });
}

export async function savePrivateResume(buffer, ext) {
  await ensureUploadDir();
  const safeExt = ext === '.docx' ? '.docx' : '.pdf';
  const storedName = `${crypto.randomUUID()}${safeExt}`;
  const fullPath = resolveSafePath(storedName);
  await fs.writeFile(fullPath, buffer, { mode: 0o600 });
  return storedName;
}

export function resolveSafePath(storedName) {
  const base = path.basename(String(storedName || ''));
  if (!/^[0-9a-f-]{36}\.(pdf|docx)$/i.test(base)) {
    throw new Error('Invalid stored filename.');
  }
  const resolved = path.resolve(config.privateUploadDir, base);
  const rootWithSep = path.resolve(config.privateUploadDir) + path.sep;
  if (!resolved.startsWith(rootWithSep)) {
    throw new Error('Unsafe file path rejected.');
  }
  return resolved;
}

export async function deletePrivateResume(storedName) {
  try {
    const fullPath = resolveSafePath(storedName);
    await fs.unlink(fullPath);
  } catch {
    // Missing file is safe to ignore during cleanup.
  }
}

export function sanitizeDownloadFilename(originalName) {
  const cleaned = path
    .basename(String(originalName || 'resume.pdf'))
    .replace(/[^a-zA-Z0-9._-]/g, '_')
    .slice(0, 100);
  return cleaned || 'resume.pdf';
}
