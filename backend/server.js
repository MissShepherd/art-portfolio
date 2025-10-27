const express = require('express');
const multer = require('multer');
const sharp = require('sharp');
const { exec } = require('child_process'); // For handling GIFs using ImageMagick
const path = require('path');
const fs = require('fs');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

// Import the Image model
const Image = require('./models/Image');

const app = express();

// MongoDB connection
const MONGO_URI = process.env.MONGO_URI;

mongoose.connect(MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
    serverSelectionTimeoutMS: 5000 // Timeout after 5 seconds
})
.then(() => {
    console.log('Connected to MongoDB');
})
.catch(err => {
    console.error('Error connecting to MongoDB:', err);
    process.exit(1); 
});

// Middleware to allow CORS
app.use(cors());

// Serve static files from the uploads directory
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Create directories for storing resized and watermarked images
const RESIZED_DIR = path.join(__dirname, 'uploads/resized');
const WATERMARKED_DIR = path.join(__dirname, 'uploads/watermarked');

if (!fs.existsSync(RESIZED_DIR)) {
    fs.mkdirSync(RESIZED_DIR, { recursive: true });
}

if (!fs.existsSync(WATERMARKED_DIR)) {
    fs.mkdirSync(WATERMARKED_DIR, { recursive: true });
}

// Set up multer for file uploads
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/'); 
    },
    filename: (req, file, cb) => {
        cb(null, file.originalname); 
    }
});

const upload = multer({ storage });

app.use(express.json());

// Mock user data for login
const users = [
    { id: 1, username: 'admin', password: '$2b$10$abcdefghijklmnopqrstuv', isAdmin: true }
];

// Login route
app.post('/api/login', async (req, res) => {
    const { username, password } = req.body;
    const user = users.find(u => u.username === username);
    
    if (!user) {
        return res.status(401).json({ message: 'Invalid username' });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
        return res.status(401).json({ message: 'Invalid password' });
    }

    const token = jwt.sign({ id: user.id, username: user.username, isAdmin: user.isAdmin }, process.env.JWT_SECRET, { expiresIn: '1h' });
    res.status(200).json({
        message: 'Login successful',
        user: { id: user.id, username: user.username, isAdmin: user.isAdmin },
        token
    });
});

// Upload route for /api/upload
app.post('/api/upload', upload.single('file'), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: 'No file uploaded' });
        }

        const uploadedFilePath = req.file.path;
        const title = req.body.title || 'Untitled';
        const watermarkText = req.body.watermarkText || '© LilliCherryArt'; // Default watermark

        const fileType = path.extname(req.file.originalname).toLowerCase();
        
        // Process GIF files
        if (fileType === '.gif') {
            const watermarkedGifPath = path.join(WATERMARKED_DIR, `watermarked_${req.file.filename}`);
            
            // Use magick instead of convert for better compatibility with newer versions of ImageMagick
            const command = `magick "${uploadedFilePath}" -gravity southeast -pointsize 20 -draw "text 10,10 '${watermarkText}'" "${watermarkedGifPath}"`;

            console.log('Executing command:', command); // Log the command for debugging

            exec(command, async (err) => {
                if (err) {
                    console.error('Error processing GIF:', err); // Log the error for debugging
                    return res.status(500).json({ message: 'Error processing GIF', error: err.message });
                }

                const newGif = new Image({
                    title,
                    originalPath: uploadedFilePath,
                    resizedPath: null, // No resizing done
                    watermarkedPath: watermarkedGifPath
                });

                await newGif.save();
                res.status(200).json({
                    message: 'GIF uploaded and watermarked successfully',
                    image: newGif
                });
            });
        } else { 
            // Process image files
            const resizedImagePath = path.join(RESIZED_DIR, `resized_${req.file.filename}`);
            const watermarkedImagePath = path.join(WATERMARKED_DIR, `watermarked_${req.file.filename}`);

            // Resize the image
            await sharp(uploadedFilePath)
                .resize(1024)
                .toFile(resizedImagePath)
                .catch(error => {
                    console.error('Error resizing image:', error); // Logging error for resizing
                    return res.status(500).json({ message: 'Error resizing image', error: error.message });
                });

            const svgWatermark = `<svg width="500" height="100">
                <text x="10" y="60" font-size="40" fill="white" opacity="0.5" font-family="Arial">${watermarkText}</text>
            </svg>`;

            // Apply watermark to the image
            await sharp(resizedImagePath)
                .composite([{ input: Buffer.from(svgWatermark), gravity: 'southeast' }])
                .toFile(watermarkedImagePath)
                .catch(error => {
                    console.error('Error applying watermark:', error); // Logging error for watermark
                    return res.status(500).json({ message: 'Error applying watermark', error: error.message });
                });

            const newImage = new Image({
                title,
                originalPath: uploadedFilePath,
                resizedPath: resizedImagePath,
                watermarkedPath: watermarkedImagePath
            });

            await newImage.save();
            res.status(200).json({
                message: 'File uploaded, resized, and watermarked successfully',
                image: newImage
            });
        }
    } catch (error) {
        console.error('Unexpected error:', error);
        res.status(500).json({ message: 'File processing failed', error: error.message });
    }
});

// Route to fetch all images (for gallery)
app.get('/api/gallery', async (req, res) => {
    try {
        const images = await Image.find();
        // Transform image paths to be accessible via the Express server
        const transformedImages = images.map(image => ({
            title: image.title,
            originalPath: `http://localhost:5000/uploads/${path.basename(image.originalPath)}`,
            resizedPath: image.resizedPath ? `http://localhost:5000/uploads/resized/${path.basename(image.resizedPath)}` : null,
            watermarkedPath: `http://localhost:5000/uploads/watermarked/${path.basename(image.watermarkedPath)}`
        }));

        res.status(200).json(transformedImages);
    } catch (error) {
        console.error('Error fetching images:', error);
        res.status(500).json({ message: 'Failed to fetch images' });
    }
});

// Start the server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
