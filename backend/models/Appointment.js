const mongoose = require('mongoose');

const AppointmentSchema = new mongoose.Schema({
    student: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    counselor: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    date: { type: Date, required: true },
    time: { type: String, required: true },
    status: { type: String, enum: ['Confirmed', 'Cancelled', 'Completed'], default: 'Confirmed' },
    isAnonymous: { type: Boolean, default: false },
    urgency: { type: String, enum: ['Low', 'Normal', 'High'] },
    reason: { type: String },
}, { timestamps: true });

module.exports = mongoose.model('Appointment', AppointmentSchema);