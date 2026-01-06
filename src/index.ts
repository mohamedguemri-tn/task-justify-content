import express, { Request, Response } from 'express';
import { authService } from './services/authService';
import { authMiddleware, AuthRequest } from './middleware/auth';
import { rateLimitMiddleware } from './middleware/rateLimit';
import { justifyText } from './utils/justify';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json({ limit: '10mb' }));
app.use(express.text({ type: 'text/plain', limit: '10mb' }));

app.post('/api/token', (req: Request, res: Response): void => {
  try {
    const { email } = req.body;

    if (!email) {
      res.status(400).json({ error: 'Email is required' });
      return;
    }

    const token = authService.generateToken(email);
    res.json({ token });
  } catch (error) {
    if (error instanceof Error) {
      res.status(400).json({ error: error.message });
    } else {
      res.status(500).json({ error: 'Internal server error' });
    }
  }
});

app.post(
  '/api/justify',
  authMiddleware,
  rateLimitMiddleware,
  (req: AuthRequest, res: Response): void => {
    try {
      const text = req.body;

      if (typeof text !== 'string') {
        res.status(400).json({ error: 'Request body must be text/plain' });
        return;
      }

      const justified = justifyText(text);
      res.type('text/plain').send(justified);
    } catch (error) {
      if (error instanceof Error) {
        res.status(400).json({ error: error.message });
      } else {
        res.status(500).json({ error: 'Internal server error' });
      }
    }
  }
);

app.get('/health', (_req: Request, res: Response): void => {
  res.json({ status: 'ok' });
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
}

export default app;
