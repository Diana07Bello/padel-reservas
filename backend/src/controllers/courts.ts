import { Router, Request, Response } from 'express';
import { CourtModel } from '../models/court';

const router = Router();

router.get('/', (req: Request, res: Response) => {
  try {
    const courts = CourtModel.findAll();
    return res.status(200).json(courts);
  } catch (err: any) {
    return res.status(500).json({ error: err.message || 'Internal server error' });
  }
});

export default router;
