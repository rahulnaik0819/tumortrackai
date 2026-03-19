const PDFDocument = require('pdfkit');
const QRCode = require('qrcode');
const { query } = require('../config/db');
const fs = require('fs');
const path = require('path');

// Ensure reports directory exists
const reportsDir = path.join(__dirname, '../reports');
if (!fs.existsSync(reportsDir)) {
  fs.mkdirSync(reportsDir, { recursive: true });
}

// @desc    Generate PDF Report with QR Code
// @route   GET /api/report/:id
const generateReport = async (req, res) => {
  try {
    const { id } = req.params;
    
    const [rows] = await query('SELECT * FROM scans WHERE id = ?', [id]);
    
    if (rows.length === 0) {
      return res.status(404).json({ message: 'Scan not found' });
    }
    
    const scan = rows[0];
    const pdfPath = path.join(reportsDir, `${id}.pdf`);
    
    // Check if report already exists
    if (fs.existsSync(pdfPath)) {
      return res.status(200).json({ 
        reportUrl: `/reports/${id}.pdf` 
      });
    }

    // Generate QR Code containing the report link (Assuming localhost:5000 for local dev)
    const reportLink = `http://localhost:5000/reports/${id}.pdf`;
    const qrCodeDataUrl = await QRCode.toDataURL(reportLink);

    // Create a document
    const doc = new PDFDocument({ margin: 50 });
    const writeStream = fs.createWriteStream(pdfPath);
    doc.pipe(writeStream);

    // Add Content to PDF
    doc.fontSize(25).bold().text('TumorTrack AI Report', { align: 'center' });
    doc.moveDown();
    
    doc.fontSize(14).font('Helvetica').text(`Patient ID: ${scan.patient_id}`);
    doc.text(`Scan ID: ${scan.id}`);
    doc.text(`Date of Scan: ${new Date(scan.created_at).toLocaleString()}`);
    doc.moveDown();
    
    doc.fontSize(18).bold().text('Analysis Results', { underline: true });
    doc.fontSize(14).font('Helvetica').moveDown(0.5);
    
    // Add colored status
    doc.text(`Tumor Detected: ${scan.tumor_detected ? 'Yes' : 'No'}`, { 
      // pdfkit doesn't support inline color easily, so we just set color normally
    });
    if (scan.tumor_detected) {
      doc.text(`Confidence Score: ${scan.confidence}%`);
      doc.text(`Estimated Tumor Size: ${scan.size_percentage}`);
      doc.text(`Severity Level: ${scan.severity}`);
    } else {
      doc.text(`Confidence Score: ${scan.confidence}%`);
      doc.text('No tumor detected in the provided MRI scan.');
    }
    
    doc.moveDown(2);
    doc.fontSize(12).text('Scan access QR Code:');
    
    // Add QR Code Image
    doc.image(Buffer.from(qrCodeDataUrl.split(',')[1], 'base64'), {
      fit: [100, 100],
      align: 'left'
    });
    
    doc.end();

    writeStream.on('finish', () => {
      res.status(200).json({ 
        reportUrl: `/reports/${id}.pdf`,
        message: 'Report generated successfully'
      });
    });

  } catch (error) {
    res.status(500).json({ message: 'Failed to generate report', error: error.message });
  }
};

module.exports = {
  generateReport
};
