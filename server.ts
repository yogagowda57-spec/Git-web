import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import { generateChatResponse } from './api/_chatHandler.js';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// AI Git Tutor Assistant API Endpoint (shared with Vercel /api/chat serverless function)
app.post('/api/chat', async (req, res) => {
  const result = await generateChatResponse(req.body || {});
  return res.status(result.status).json(result.body);
});

// Start Full-Stack Server
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
