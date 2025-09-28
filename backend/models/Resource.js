const mongoose = require('mongoose');

const ResourceSchema = new mongoose.Schema({
    title: { type: String, required: true },
    type: { type: String, enum: ['video', 'audio', 'pdf', 'article'], required: true },
    category: { type: String, required: true },
    languages: [String],
    description: { type: String },
    thumbnail: { type: String }, // URL to thumbnail image
    duration: { type: String }, // e.g., '15:30'
    pages: { type: Number },
});

module.exports = mongoose.model('Resource', ResourceSchema);