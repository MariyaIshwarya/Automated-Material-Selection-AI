import express from 'express';
import cors from 'cors';
import aiRoutes from './routes/ai.js';
import materialsRoutes from './routes/materials.js';
import setupRoutes from './routes/setup.js';
import recommendationsRoutes from './routes/recommendations.js';
import { connectDB, checkConnection } from './db/connection.js';

const app = express();
const PORT = 9000;

app.use(cors());
app.use(express.json());

app.use('/api/ai', aiRoutes);
app.use('/api/materials', materialsRoutes);
app.use('/api/setup', setupRoutes);
app.use('/api/recommendations', recommendationsRoutes);

// Health check endpoint
app.get('/api/health', async (req, res) => {
  const dbStatus = await checkConnection();
  res.json({
    status: 'ok',
    database: dbStatus
  });
});

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`AI Backend running on http://localhost:${PORT}`);
  });
}).catch(console.error);