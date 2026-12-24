import 'dotenv/config';
import cors from 'cors';
import express from 'express';
import connectDB from './config/db.js';
import eventRoutes from './routes/event.routes.js';
import registrationRoutes from './routes/registration.routes.js';

const app = express();
app.use(cors());
app.use(express.json());

app.get('/api/health', (_req, res) => res.json({ message: 'Campus Event API is running.' }));
app.use('/api/events', eventRoutes);
app.use('/api/registrations', registrationRoutes);

const port = process.env.PORT || 5000;

try {
  await connectDB();
  app.listen(port, () => console.log(`Server running on port ${port}`));
} catch (error) {
  console.error('Unable to start the server:', error.message);
  process.exit(1);
}

