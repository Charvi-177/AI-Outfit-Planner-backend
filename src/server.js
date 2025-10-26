import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import path from 'path';
import { fileURLToPath } from 'url';

import healthRouter from './routes/health.js';
import outfitsRouter from './routes/outfits.js';
import uploadRouter from './routes/upload.js';

const app = express();

// Basic config
const PORT = process.env.PORT || 5000;
const ORIGIN = process.env.ORIGIN || '*';

app.use(cors({ origin: ORIGIN }));
app.use(express.json({ limit: '5mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'));

// Static uploads folder (for demo)
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
app.use('/uploads', express.static(path.join(__dirname, '..', 'uploads')));

// Routes
app.use('/api/health', healthRouter);
app.use('/api/outfits', outfitsRouter);
app.use('/api/upload', uploadRouter);

// Root
app.get('/', (_req, res) => {
  res.json({ name: 'AI Outfit Planner Backend', status: 'ok' });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Not Found', path: req.originalUrl });
});

// Error handler
app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(err.status || 500).json({ error: err.message || 'Internal Server Error' });
});

app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});
