const express = require('express');
const { testUpload } = require('../controllers/testController');

const router = express.Router();

// Test upload endpoint (doesn't require Google Drive API)
router.post('/test-upload', testUpload);

module.exports = router;