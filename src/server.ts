import express from 'express';
import userRoutes from './routes/UserRoutes';
import { requestLogger } from './middleware/requestLogger';

const app = express();

// Global middleware — parses incoming JSON bodies automatically
app.use(express.json());

// Observability middleware — logs every request
app.use(requestLogger);

// Mount all user-related routes under /api
app.use('/api', userRoutes);

// Root route — simple welcome message
app.get('/', (_req, res) => {
  res.status(200).json({ message: "Welcome to the Elevvo API" });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});