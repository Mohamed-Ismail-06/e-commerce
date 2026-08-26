import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import { connectDB } from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import productRoutes from './routes/productRoutes.js';
import orderRoutes from './routes/orderRoutes.js';

await connectDB();
const app = express();
const allowedOrigins = [
  process.env.CLIENT_URL,
  /^http:\/\/localhost:517\d$/,
  /^http:\/\/127\.0\.0\.1:517\d$/
].filter(Boolean);
app.use(cors({
  origin(origin, callback) {
    if (!origin || allowedOrigins.some(rule => typeof rule === 'string' ? rule === origin : rule.test(origin))) return callback(null, true);
    callback(new Error(`Origin ${origin} is not allowed by CORS.`));
  }
}));
app.use(express.json()); app.use(morgan('dev'));
app.get('/api/health', (_req, res) => res.json({ status: 'ok' }));
app.use('/api/auth', authRoutes); app.use('/api/products', productRoutes); app.use('/api/orders', orderRoutes);
app.use((err, _req, res, _next) => { console.error(err); res.status(400).json({ message: err.message || 'Something went wrong.' }); });
app.listen(process.env.PORT || 5000, () => console.log('API running on port ' + (process.env.PORT || 5000)));
