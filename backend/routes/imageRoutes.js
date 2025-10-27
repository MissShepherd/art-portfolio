const express = require('express');
const multer = require('multer');
const sharp = require('sharp');
const path = require('path');
const mongoose = require('mongoose');
const imageRoutes = require('./routes/imageUpload'); 
const fs = require('fs');
const isAdmin = require('./middleware/isAdmin'); // Import the isAdmin middleware

// Initialize router
const router = express.Router();

// Ensure directories exist
const ensureDirectoryExists = (dir) => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
};

// Define paths for image storage
const UPLOAD_DIR = 'uploads/';
const RESIZED_DIR = 'uploads/resized/'; // Ensure paths are relative to the server
const WATERMARKED_DIR = 'uploads/watermarked/'; // Ensure paths are relative to the server

ensureDirectoryExists(UPLOAD_DIR);
ensureDirectoryExists(RESIZED_DIR);
ensureDirectoryExists(WATERMARKED_DIR);

// Define storage for Multer (file uploads)
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, UPLOAD_DIR);
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

const upload = multer({ storage });

// MongoDB Image Schema
const ImageSchema = new mongoose.Schema({
  original_filename: String,
  upload_date: Date,
  uploader: String,
  image_paths: {
    original: String,
    resized: String,
    watermarked: String
  },
  sizes: {
    original: { width: Number, height: Number },
    resized: { width: Number, height: Number }
  },
  watermark_text: String,
  imagewizard_status: {
    resized: Boolean,
    watermarked: Boolean
  },
  processing_log: [
    {
      status: String,
      timestamp: Date,
      message: String
    }
  ]
});

const Image = mongoose.model('Image', ImageSchema);

// Upload route to handle file upload and processing
// Use the isAdmin middleware to restrict access to this route
router.post('/upload', isAdmin, upload.single('file'), async (req, res) => {
  const { userId, originalFileName, watermarkText, watermarkPlacement } = req.body;

  // Check if file and required fields are present
  if (!req.file || !userId || !originalFileName || !watermarkText || !watermarkPlacement) {
    return res.status(400).json({ message: 'Missing required fields' });
  }

  const originalImagePath = req.file.path;

  try {
    const resizedImagePath = path.join(RESIZED_DIR, `resized_${req.file.filename}`);
    const watermarkedImagePath = path.join(WATERMARKED_DIR, `watermarked_${req.file.filename}`);

    // Fetch original image dimensions
    const { width, height } = await sharp(originalImagePath).metadata().then(metadata => ({
      width: metadata.width,
      height: metadata.height
    }));

    // Resize the image using sharp
    await sharp(originalImagePath).resize(1024).toFile(resizedImagePath);

    // Dynamic watermark placement
    const { position, offsetX, offsetY } = JSON.parse(watermarkPlacement);
    const svgWatermark = `<svg><text x="${offsetX}" y="${offsetY}" font-size="100" fill="white">${watermarkText}</text></svg>`;

    // Apply watermark using sharp on the resized image
    await sharp(resizedImagePath)
      .composite([{
        input: Buffer.from(svgWatermark),
        gravity: position // Use dynamic gravity based on user input
      }])
      .toFile(watermarkedImagePath);

    // Serve URLs dynamically based on request
    const baseUrl = `${req.protocol}://${req.get('host')}`;

    // Save image metadata to MongoDB
    const newImage = new Image({
      original_filename: originalFileName,
      upload_date: new Date(),
      uploader: userId,
      image_paths: {
        original: `${baseUrl}/${originalImagePath}`, // Update to serve via HTTP
        resized: `${baseUrl}/${resizedImagePath}`, // Update to serve via HTTP
        watermarked: `${baseUrl}/${watermarkedImagePath}` // Update to serve via HTTP
      },
      sizes: {
        original: { width, height },
        resized: { width: 1024, height: Math.round((height / width) * 1024) }
      },
      watermark_text: watermarkText,
      imagewizard_status: {
        resized: true,
        watermarked: true
      },
      processing_log: [
        { status: 'resize_complete', timestamp: new Date(), message: 'Resized to 1024px width' },
        { status: 'watermark_complete', timestamp: new Date(), message: 'Watermark applied' }
      ]
    });

    await newImage.save();

    res.status(201).json({ message: 'Image uploaded and processed successfully', data: newImage });
  } catch (error) {
    console.error('Error uploading and processing image:', error);
    res.status(500).json({ message: 'Error processing image', error: error.message });
  }
});

// Fetch all images
router.get('/images', async (req, res) => {
  try {
    const images = await Image.find().sort({ upload_date: -1 });
    // Return only the relevant fields
    const responseImages = images.map(image => ({
      original_filename: image.original_filename,
      upload_date: image.upload_date,
      uploader: image.uploader,
      image_paths: image.image_paths,
      sizes: image.sizes,
      watermark_text: image.watermark_text,
      imagewizard_status: image.imagewizard_status,
      processing_log: image.processing_log
    }));

    res.status(200).json(responseImages);
  } catch (error) {
    console.error('Error fetching images:', error);
    res.status(500).json({ message: 'Error fetching images', error: error.message });
  }
});


module.exports = router;
