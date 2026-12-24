import mongoose from 'mongoose';
import Event from '../models/Event.js';
import Registration from '../models/Registration.js';

export async function createRegistration(req, res) {
  try {
    const { studentName, rollNumber, email, department, eventId } = req.body;
    if (![studentName, rollNumber, email, department, eventId].every((value) => String(value || '').trim())) {
      return res.status(400).json({ message: 'All fields are required.' });
    }
    if (!mongoose.Types.ObjectId.isValid(eventId)) {
      return res.status(400).json({ message: 'Please select a valid event.' });
    }
    const event = await Event.findById(eventId);
    if (!event) return res.status(404).json({ message: 'The selected event does not exist.' });

    const existing = await Registration.findOne({ rollNumber: rollNumber.trim().toUpperCase(), eventId });
    if (existing) return res.status(409).json({ message: 'This student is already registered for that event.' });

    const registration = await Registration.create({ studentName, rollNumber, email, department, eventId });
    await registration.populate('eventId', 'title category eventDate venue');
    res.status(201).json(registration);
  } catch (error) {
    const status = error.code === 11000 ? 409 : 400;
    res.status(status).json({ message: error.code === 11000 ? 'This student is already registered for that event.' : error.message });
  }
}

export async function getRegistrations(_req, res) {
  try {
    const registrations = await Registration.find()
      .populate('eventId', 'title category eventDate venue')
      .sort({ createdAt: -1 });
    res.json(registrations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

