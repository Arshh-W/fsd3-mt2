import Event from '../models/Event.js';
import Registration from '../models/Registration.js';

export async function createEvent(req, res) {
  try {
    const event = await Event.create(req.body);
    res.status(201).json(event);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}

export async function getEvents(_req, res) {
  try {
    const events = await Event.find().sort({ eventDate: 1 });
    res.json(events);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

export async function deleteEvent(req, res) {
  try {
    const event = await Event.findByIdAndDelete(req.params.id);
    if (!event) return res.status(404).json({ message: 'Event not found.' });
    await Registration.deleteMany({ eventId: event._id });
    res.json({ message: 'Event deleted successfully.' });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}

