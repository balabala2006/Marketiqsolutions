// Local development server with MongoDB connection
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');

const app = express();
const PORT = process.env.PORT || 5000;

// Security middleware
app.use(helmet());

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  message: 'Too many requests from this IP, please try again later.'
});
app.use(limiter);

// CORS configuration
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}));

// Body parsing middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// MongoDB connection (local or Atlas) - Non-blocking
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/marketiq';

// Connect to MongoDB without blocking server startup
mongoose.connect(MONGODB_URI, {
  serverSelectionTimeoutMS: 2000, // Only wait 2 seconds
  connectTimeoutMS: 2000,
  socketTimeoutMS: 2000
})
.then(() => console.log('✅ Connected to MongoDB'))
.catch(err => {
  console.log('⚠️ MongoDB not available - running in offline mode');
  console.log('💡 Set MONGODB_URI environment variable for database features');
});

// Routes
app.use('/api/contact', require('./routes/contact'));
app.use('/api/feedback', require('./routes/feedback'));
app.use('/api/blog', require('./routes/blog'));
app.use('/api/careers', require('./routes/careers'));
app.use('/api/team', require('./routes/team'));

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    timestamp: new Date().toISOString(),
    database: mongoose.connection.readyState === 1 ? 'Connected' : 'Disconnected'
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ 
    error: 'Something went wrong!',
    message: process.env.NODE_ENV === 'development' ? err.message : 'Internal server error'
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📊 Health check: http://localhost:${PORT}/api/health`);
  console.log(`🌐 Frontend should run on: http://localhost:5173`);
});


