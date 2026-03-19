const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const { initDB } = require('./config/db');
const scanRoutes = require('./routes/scanRoutes');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Static folder for uploaded/segmented images and PDFs
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
app.use('/reports', express.static(path.join(__dirname, 'reports')));

// Initialize Database
initDB();

// Routes
if (scanRoutes) {
  app.use('/api', scanRoutes);
}

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`TumorTrack AI Backend running on port ${PORT}`);
});
