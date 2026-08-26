import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import userRoutes from './routes/UserRoutes';
import authRoutes from './routes/AuthRoutes';
import { requestLogger } from './middleware/requestLogger';
import { createUser } from './models/User';

const app = express();

// Only allow requests from these trusted origins
app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:3001'], // example frontend URLs
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
}));

// Global middleware — parses incoming JSON bodies automatically
app.use(express.json());

// Observability middleware — logs every request
app.use(requestLogger);

// Mount all user-related routes under /api
app.use('/api', userRoutes);

// Mount auth routes under /api/auth
app.use('/api/auth', authRoutes);

// Root route — simple welcome message
app.get('/', (_req, res) => {
  res.status(200).json({ message: "Welcome to the Elevvo API" });
});

// Seed one test user when the server starts (for demo purposes)
createUser('admin', 'password123', 'ADMIN');

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});