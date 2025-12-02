const express = require('express');
const cors = require('cors');
require('dotenv').config({ path: './server/.env' });

// Safety: log any unexpected crashes so we can diagnose why the process exits
process.on('uncaughtException', (err) => {
  console.error('💥 UNCAUGHT EXCEPTION:', err && err.stack ? err.stack : err);
});
process.on('unhandledRejection', (reason) => {
  console.error('💥 UNHANDLED REJECTION:', reason);
});

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:5173',
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Import routes
const moviesRouter = require('./routes/movies');
const showtimesRouter = require('./routes/showtimes');
const bookingsRouter = require('./routes/bookings');
const staffRouter = require('./routes/staff');

// API Routes
app.use('/api/movies', moviesRouter);
app.use('/api/showtimes', showtimesRouter);
app.use('/api/bookings', bookingsRouter);
app.use('/api/staff', staffRouter);

// Root: trả về health hoặc HTML đơn giản
app.get('/', (req, res) => {
  if (req.accepts('html')) {
    return res.send(`
      <html>
        <head><meta charset="utf-8"><title>QLRapPhim API</title></head>
        <body>
          <h2>QLRapPhim API</h2>
          <p>Server đang hoạt động.</p>
          <ul>
            <li><a href="/api/health">/api/health</a></li>
            <li><a href="/api/movies">/api/movies</a></li>
            <li><a href="/api/showtimes">/api/showtimes</a></li>
            <li><a href="/api/bookings">/api/bookings</a></li>
          </ul>
        </body>
      </html>
    `);
  }

  return res.json({ success: true, message: 'Server đang hoạt động', endpoints: ['/api/health','/api/movies','/api/showtimes','/api/bookings'] });
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'Server đang hoạt động',
    timestamp: new Date().toISOString()
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('❌ Lỗi server:', err);
  res.status(500).json({
    success: false,
    message: 'Có lỗi xảy ra trên server',
    error: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'API endpoint không tồn tại'
  });
});

// Start server
app.listen(PORT, () => {
  console.log('='.repeat(50));
  console.log(`🚀 Server đang chạy tại: http://localhost:${PORT}`);
  console.log(`📊 API Documentation:`);
  console.log(`   - GET    /api/movies`);
  console.log(`   - GET    /api/showtimes`);
  console.log(`   - POST   /api/bookings`);
  console.log(`   - POST   /api/staff/login`);
  console.log(`   - GET    /api/health`);
  console.log('='.repeat(50));
});

// Graceful shutdown
process.on('SIGINT', async () => {
  console.log('\n🛑 Đang tắt server...');
  console.log('Stack at SIGINT handler:');
  console.log(new Error('SIGINT stack').stack);
  try {
    // give a moment for logs to flush
    setTimeout(() => process.exit(0), 250);
  } catch (e) {
    process.exit(0);
  }
});
