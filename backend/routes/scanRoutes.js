const express = require('express');
const router = express.Router();

const upload = require('../middlewares/uploadMiddleware');
const { uploadScan, predictScan, getHistory } = require('../controllers/scanController');
const { generateReport } = require('../controllers/reportController');

router.post('/upload', upload.single('image'), uploadScan);
router.post('/predict', predictScan);
router.get('/history', getHistory);
router.get('/report/:id', generateReport);

module.exports = router;
