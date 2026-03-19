const { randomUUID } = require('crypto');
const { query } = require('../config/db');

// @desc    Upload MRI image
// @route   POST /api/upload
// @access  Public
const uploadScan = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'Please upload a file' });
    }

    res.status(200).json({
      message: 'File uploaded successfully',
      imagePath: `/uploads/${req.file.filename}`
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Process Image
// @route   POST /api/predict
const predictScan = async (req, res) => {
  try {
    const { patient_id, imagePath } = req.body;
    if (!patient_id || !imagePath) {
      return res.status(400).json({ message: 'Patient ID and image path are required' });
    }

    const id = randomUUID();
    
    // Simulate AI Model Processing Time
    setTimeout(async () => {
      const isTumor = Math.random() > 0.3;
      const confidence = isTumor ? parseFloat((80 + Math.random() * 19).toFixed(2)) : parseFloat((95 + Math.random() * 4).toFixed(2));
      const size_percentage = isTumor ? `${(5 + Math.random() * 20).toFixed(1)}%` : '0%';
      let severity = 'Low';
      if (isTumor) {
        const sizeVal = parseFloat(size_percentage);
        if (sizeVal > 15) severity = 'High';
        else if (sizeVal > 8) severity = 'Medium';
      } else {
        severity = 'None';
      }

      const segmented_image = imagePath; // Mocking segmented image using uploaded one

      try {
        const sqlQuery = `
          INSERT INTO scans (id, patient_id, original_image, segmented_image, tumor_detected, confidence, size_percentage, severity)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        `;
        await query(sqlQuery, [id, patient_id, imagePath, segmented_image, isTumor, confidence, size_percentage, severity]);
        
        res.status(200).json({
          id,
          tumorDetected: isTumor,
          confidence,
          size: size_percentage,
          severity,
          imageUrl: segmented_image
        });
      } catch (dbErr) {
        console.error('DB Insert Error:', dbErr);
        res.status(500).json({ message: 'Database error', error: dbErr.message });
      }
    }, 2500); // 2.5s delay for realistic UI loading
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get History
// @route   GET /api/history
const getHistory = async (req, res) => {
  try {
    const [rows] = await query('SELECT * FROM scans ORDER BY created_at DESC');
    res.status(200).json(rows);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch history', error: error.message });
  }
};

module.exports = {
  uploadScan,
  predictScan,
  getHistory
};
