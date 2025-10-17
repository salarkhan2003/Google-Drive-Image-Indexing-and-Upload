const express = require('express');
const { uploadFromDrive } = require('../controllers/uploadController');

const router = express.Router();

/**
 * @route POST /api/upload-from-drive
 * @desc Upload images from Google Drive link
 * @access Public
 */
router.post('/upload-from-drive', uploadFromDrive);

module.exports = router;