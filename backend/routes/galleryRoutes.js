const express = require('express');
const { getImages, getImageMetadata } = require('../controllers/galleryController');

const router = express.Router();

/**
 * @route GET /api/images
 * @desc Get all processed images
 * @access Public
 */
router.get('/images', getImages);

/**
 * @route GET /api/images/:id/metadata
 * @desc Get metadata for a specific image
 * @access Public
 */
router.get('/images/:id/metadata', getImageMetadata);

module.exports = router;