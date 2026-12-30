import multer from 'multer';
import path from 'node:path';
import { config } from '../config.js';

const ALLOWED_EXTENSIONS = new Set(['.pdf', '.docx']);
const ALLOWED_MIME = new Set([
  'application/pdf',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
]);

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: config.maxResumeBytes,
    files: 1,
  },
  fileFilter: (_req, file, cb) => {
    const ext = path.extname(file.originalname || '').toLowerCase();
    if (!ALLOWED_EXTENSIONS.has(ext)) {
      return cb(new Error('Only PDF and DOCX resume files are accepted.'));
    }
    if (file.mimetype && !ALLOWED_MIME.has(file.mimetype)) {
      // Allow octet-stream only if extension matches; magic-byte check below enforces real content.
      if (file.mimetype !== 'application/octet-stream') {
        return cb(new Error('Invalid resume file format. Upload a PDF or DOCX file.'));
      }
    }
    return cb(null, true);
  },
});

export function detectResumeMagicBytes(buffer, originalName) {
  if (!buffer || buffer.length < 8) return null;
  const ext = path.extname(originalName || '').toLowerCase();

  // PDF starts with "%PDF-" (0x25 0x50 0x44 0x46 0x2D)
  const isPdf =
    buffer[0] === 0x25 &&
    buffer[1] === 0x50 &&
    buffer[2] === 0x44 &&
    buffer[3] === 0x46 &&
    buffer[4] === 0x2d;

  // DOCX is a ZIP container starting with "PK\x03\x04"
  const isZip =
    buffer[0] === 0x50 &&
    buffer[1] === 0x4b &&
    buffer[2] === 0x03 &&
    buffer[3] === 0x04;

  if (ext === '.pdf' && isPdf) {
    return { ext: '.pdf', mimeType: 'application/pdf' };
  }
  if (ext === '.docx' && isZip) {
    return {
      ext: '.docx',
      mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    };
  }
  return null;
}

export function singleResumeUpload(req, res, next) {
  upload.single('resume')(req, res, (err) => {
    if (!err) return next();
    if (err instanceof multer.MulterError && err.code === 'LIMIT_FILE_SIZE') {
      const mb = Math.round(config.maxResumeBytes / (1024 * 1024));
      return res.status(400).json({ error: `Resume file must be ${mb} MB or smaller.` });
    }
    return res.status(400).json({ error: err.message || 'Could not process resume upload.' });
  });
}
