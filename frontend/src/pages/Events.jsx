import { useEffect, useState } from 'react';
import EventForm from '../components/EventForm.jsx';
import EventList from '../components/EventList.jsx';
import { createEvent, deleteEvent, getEvents } from '../services/event.service.js';

export default function Events() {
  const [events, setEvents] = useState([]);
  const [error, setError] = useState('');

  async function loadEvents() {
    try {
      setEvents(await getEvents());
      setError('');
    } catch (err) {
      setError(err.message);
    }
  }

  useEffect(() => { loadEvents(); }, []);

  async function handleCreate(event) {
    const created = await createEvent(event);
    setEvents((current) => [created, ...current]);
  }

  async function handleDelete(id) {
    setError('');
    try {
      await deleteEvent(id);
      setEvents((current) => current.filter((event) => event._id !== id));
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <section className="content-grid">
      <div className="list-column">
        <div className="section-title section-title-inline"><div><div className="eyebrow">WHAT'S HAPPENING</div><h2>Campus calendar <span className="count-pill">{events.length}</span></h2></div></div>
        {error && <p className="error-banner" role="alert">{error}</p>}
        <EventList events={events} onDelete={handleDelete} />
      </div>
      <EventForm onCreate={handleCreate} />
    </section>
  );
}

