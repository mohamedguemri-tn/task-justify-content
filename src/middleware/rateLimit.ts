import { Response, NextFunction } from 'express';
import { AuthRequest } from './auth';
import { rateLimitService } from '../services/rateLimitService';
import { countWords } from '../utils/justify';

export function rateLimitMiddleware(req: AuthRequest, res: Response, next: NextFunction): void {
  const token = req.token;
  if (!token) {
    res.status(401).json({ error: 'Unauthorized' });
    return;
  }

  const text = req.body;
  if (typeof text !== 'string') {
    res.status(400).json({ error: 'Request body must be text/plain' });
    return;
  }

  const wordCount = countWords(text);

  if (!rateLimitService.canProcessWords(token, wordCount)) {
    res.status(402).json({
      error: 'Payment Required',
      message: 'Daily word limit exceeded'
    });
    return;
  }

  rateLimitService.addUsage(token, wordCount);
  next();
}
