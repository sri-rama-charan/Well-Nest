const Appointment = require('../models/Appointment');
const User = require('../models/User');

// Get all appointments for the logged-in student
exports.getAppointments = async (req, res) => {
    try {
        const appointments = await Appointment.find({ student: req.user.id }).populate('counselor', 'name specialization img');
        res.status(200).json(appointments);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

// Book a new appointment
exports.bookAppointment = async (req, res) => {
    const { counselorId, date, time, reason, isAnonymous, urgency } = req.body;
    try {
        const newAppointment = new Appointment({
            student: req.user.id,
            counselor: counselorId,
            date,
            time,
            reason,
            isAnonymous,
            urgency
        });
        const appointment = await newAppointment.save();
        res.status(201).json(appointment);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

// Reschedule an appointment
exports.rescheduleAppointment = async (req, res) => {
    try {
        let appointment = await Appointment.findById(req.params.id);
        if (!appointment) return res.status(404).json({ message: 'Appointment not found' });
        if (appointment.student.toString() !== req.user.id) {
            return res.status(401).json({ message: 'User not authorized' });
        }
        appointment = await Appointment.findByIdAndUpdate(req.params.id, { $set: req.body }, { new: true });
        res.status(200).json(appointment);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

// Cancel an appointment
exports.cancelAppointment = async (req, res) => {
    try {
        let appointment = await Appointment.findById(req.params.id);
        if (!appointment) return res.status(404).json({ message: 'Appointment not found' });
         if (appointment.student.toString() !== req.user.id) {
            return res.status(401).json({ message: 'User not authorized' });
        }
        await Appointment.findByIdAndDelete(req.params.id);
        res.status(200).json({ message: 'Appointment removed' });
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};