const mongoose = require('mongoose');

const imageSchema = new mongoose.Schema({
    title: { type: String, required: true },
    originalPath: { type: String, required: true },
    resizedPath: { type: String, required: false },
    watermarkedPath: { type: String, required: true }
});

module.exports = mongoose.model('Image', imageSchema);
