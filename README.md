<<<<<<< HEAD
# TumorTrack AI

An advanced MRI Tumor Detection and Segregation Web Application built with React, Node.js, Express, and MySQL.

## Features
- **Modern UI**: Built with React, Tailwind CSS, and Framer Motion with Dark/Light mode support.
- **RESTful API**: Node.js and Express backend handling file uploads via Multer.
- **AI Simulation**: Mock endpoints that simulate a U-Net model response for tumor detection metrics and segregated comparisons.
- **Reporting**: Automated PDF report generation with embedded QR codes for easy sharing.
- **Data Persistence**: Scan history stored in MySQL database for fast retrieval.

## Prerequisites
- Node.js (v18+ recommended)
- MySQL Server (must be running on localhost port 3306)

## Setup Instructions

### 1. Database Configuration
1. Ensure your local MySQL server is running.
2. The application will automatically attempt to create the `tumortrack` database and `scans` table on startup.
3. If your MySQL credentials differ from `root` with no password, update `backend/.env`:
   ```env
   PORT=5000
   DB_HOST=127.0.0.1
   DB_USER=root
   DB_PASSWORD=your_password
   DB_NAME=tumortrack
   ```

### 2. Backend Setup
```bash
cd backend
npm install
npm run dev
```
The API server will run on `http://localhost:5000`.

### 3. Frontend Setup
Open a new terminal window:
```bash
cd frontend
npm install
npm run dev
```
The React frontend will start (usually on `http://localhost:5173`). 

---
**Note**: This is a simulated environment intended for demonstration. In a real-world scenario, the `/api/predict` endpoint would connect to a Python/Flask microservice or ML pipeline running actual PyTorch/TensorFlow models.
=======
# tumortrack-ai
>>>>>>> ec2d88a1293b2749484c7ff4534446265766f7d4
