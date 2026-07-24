import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import cookieParser from 'cookie-parser';
import rateLimit from 'express-rate-limit';
import { errorHandler } from './middleware/index.ts';
import routes from './routes/index.ts';

const app = express();
const PORT = parseInt(process.env.PORT || '3001', 10);

app.use(helmet());
app.use(cors({ origin: ['http://localhost:5173'], credentials: true }));
app.use(express.json({ limit: '10mb' }));
app.use(cookieParser());
app.use(morgan('dev'));

const limiter = rateLimit({
  windowMs: 60 * 1000,
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
});
app.use(limiter);

app.use('/api/v1', routes);

app.use(errorHandler);

export function createServer() {
  return new Promise<number>((resolve) => {
    app.listen(PORT, () => {
      console.log(`Backend running on http://localhost:${PORT}`);
      resolve(PORT);
    });
  });
}

createServer();

export default app;
