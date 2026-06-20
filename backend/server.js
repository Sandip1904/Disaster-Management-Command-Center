require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const morgan = require('morgan');
const http = require('http');
const { Server } = require('socket.io');
const socketHandler = require('./socketHandler');
const errorHandler = require('./middleware/errorHandler');

const incidentsRoutes = require('./routes/incidents');
const resourcesRoutes = require('./routes/resources');
const alertsRoutes = require('./routes/alerts');
const teamsRoutes = require('./routes/teams');
const analyticsRoutes = require('./routes/analytics');
const reportsRoutes = require('./routes/reports');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: '*' },
  transports: ['websocket', 'polling'],
});

mongoose.connect(process.env.MONGO_URI || 'mongodb://mongo:27017/disaster')
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error(err));

app.use(cors());
app.use(morgan('dev'));
app.use(express.json());

// API routes
app.use('/api/incidents', incidentsRoutes);
app.use('/api/resources', resourcesRoutes);
app.use('/api/alerts', alertsRoutes);
app.use('/api/teams', teamsRoutes);
app.use('/api/analytics', analyticsRoutes);
app.use('/api/reports', reportsRoutes);

// Error handler
app.use(errorHandler);

// Socket.io
socketHandler(io);

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => console.log(`Backend running on port ${PORT}`));