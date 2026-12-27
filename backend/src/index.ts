import express, { Request, Response } from 'express';
import cors from 'cors';
import { initDb } from './db/init';

import authRouter from './controllers/auth';
import courtsRouter from './controllers/courts';
import reservationsRouter from './controllers/reservations';

const app = express();
const PORT = process.env.PORT || 5000;

// Initialize Database & seed courts
initDb();

app.use(cors());
app.use(express.json());

// Base health check endpoint
app.get('/api/health', (req: Request, res: Response) => {
  res.status(200).json({ status: 'ok', message: 'Padel Reservation API is running' });
});

// Routers
app.use('/api/auth', authRouter);
app.use('/api/courts', courtsRouter);
app.use('/api/reservations', reservationsRouter);


app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

export default app;
