// Express.js backend entry point
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const cookieParser = require('cookie-parser');

// Load environment variables
dotenv.config();

const app = express();
app.use(express.json());
app.use(cors({ origin: process.env.FRONTEND_URL, credentials: true }));
app.use(cookieParser());

// MongoDB connection
mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}).then(() => console.log('MongoDB connected'));

// Import routes
const authRoutes = require('./routes/auth');
const teamRoutes = require('./routes/team');
const playerRoutes = require('./routes/player');
const matchRoutes = require('./routes/match');
const fixtureRoutes = require('./routes/fixture');
const scorecardRoutes = require('./routes/scorecard');
const newsRoutes = require('./routes/news');
const galleryRoutes = require('./routes/gallery');
const contactRoutes = require('./routes/contact');
const standingRoutes = require('./routes/standing');
const rankingRoutes = require('./routes/ranking');

// API routes
app.use('/api/auth', authRoutes);
app.use('/api/teams', teamRoutes);
app.use('/api/players', playerRoutes);
app.use('/api/matches', matchRoutes);
app.use('/api/fixtures', fixtureRoutes);
app.use('/api/scorecards', scorecardRoutes);
app.use('/api/news', newsRoutes);
app.use('/api/galleries', galleryRoutes);
app.use('/api/contacts', contactRoutes);
app.use('/api/standings', standingRoutes);
app.use('/api/rankings', rankingRoutes);

// Health check
app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
