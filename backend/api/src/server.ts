import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectDatabase } from './config/database';
import userRoutes from './routes/userRoutes';
import activityRoutes from './routes/activityRoutes';
import battleRoutes from './routes/battleRoutes';
import sessionRoutes from './routes/sessionRoutes';
import statusRoutes from './routes/statusRoutes';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

app.use('/api/users', userRoutes);
app.use('/api/activities', activityRoutes);
app.use('/api/battles', battleRoutes);
app.use('/api/sessions', sessionRoutes);
app.use('/api/status', statusRoutes);

app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date() });
});

app.get('/api', (req, res) => {
  res.json({
    message: 'Gitty API',
    version: '0.4.0',
    progress: '40%',
    documentation: '/api/status'
  });
});

connectDatabase().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
});

export default app;
