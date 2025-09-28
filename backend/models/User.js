const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, enum: ['student', 'counselor'], default: 'student' },
    // Counselor-specific fields
    specialization: { type: String },
    languages: [String],
    bio: { type: String },
    qualifications: [String],
    img: { type: String },
    availability: { type: Map, of: [String] }
});

module.exports = mongoose.model('User', UserSchema);