import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

import authRoutes from './routes/authRoutes.js';
import dataHewanRoutes from './routes/dataHewanRoutes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;
console.log("DB URL:", process.env.DATABASE_URL);
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api/auth', authRoutes);
app.use('/api/data-hewan', dataHewanRoutes);

app.get('/', (req, res) => {
  res.json({
    success: true,
    message: '🚀 Backend UTS Prisma jalan!'
  });
});
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route ${req.method} ${req.path} tidak ditemukan.`
  });
});
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({
    success: false,
    message: 'Terjadi kesalahan server.'
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Server berjalan di http://localhost:${PORT}`);
});