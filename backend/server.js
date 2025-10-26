import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './config/database.js';
import moodRoutes from './routes/moodRoutes.js';

// Load environment variables
dotenv.config();

// Initialize express
const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors()); // Allow frontend to call backend
app.use(express.json()); // Parse JSON bodies
app.use(express.urlencoded({ extended: true })); // Parse URL-encoded bodies

// Connect to MongoDB
connectDB();

// Routes
app.use('/api', moodRoutes);

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    message: '💕 Welcome to MoodSync API',
    version: '1.0.0',
    endpoints: {
      health: '/api/health',
      sync: 'POST /api/mood/sync',
      log: 'POST /api/mood/log',
      history: 'GET /api/syncs/history',
      latest: 'GET /api/mood/:userId/latest',
      checkPartner: 'GET /api/mood/check-partner/:userId'
    }
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Endpoint not found' });
});

// Error handler
app.use((err, req, res, next) => {
  console.error('Server error:', err);
  res.status(500).json({ 
    error: 'Internal server error',
    message: err.message 
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`\n🚀 MoodSync Server Started`);
  console.log(`📍 URL: http://localhost:${PORT}`);
  console.log(`🏥 Health: http://localhost:${PORT}/api/health`);
  console.log(`📚 Docs: http://localhost:${PORT}/\n`);
});
