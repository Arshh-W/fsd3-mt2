import { useState } from 'react';

const initialForm = {
  title: '',
  description: '',
  category: 'Workshop',
  venue: '',
  eventDate: '',
  maxParticipants: ''
};

export default function EventForm({ onCreate }) {
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  function updateField(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setSaving(true);
    try {
      await onCreate({ ...form, maxParticipants: Number(form.maxParticipants) });
      setForm(initialForm);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <form className="form-card" onSubmit={handleSubmit}>
      <div className="section-title">
        <div><div className="eyebrow">MAKE IT HAPPEN</div><h2>Add an event</h2></div>
        <span className="step-number">01</span>
      </div>
      <label>Event title<input name="title" value={form.title} onChange={updateField} placeholder="e.g. Design Thinking Workshop" required /></label>
      <label>Description<textarea name="description" value={form.description} onChange={updateField} placeholder="What should attendees know?" rows="3" required /></label>
      <div className="field-row">
        <label>Category<select name="category" value={form.category} onChange={updateField}><option>Workshop</option><option>Seminar</option><option>Hackathon</option><option>Competition</option></select></label>
        <label>Venue<input name="venue" value={form.venue} onChange={updateField} placeholder="e.g. Innovation Lab" required /></label>
      </div>
      <div className="field-row">
        <label>Date &amp; time<input type="datetime-local" name="eventDate" value={form.eventDate} onChange={updateField} required /></label>
        <label>Seats available<input type="number" name="maxParticipants" value={form.maxParticipants} onChange={updateField} min="1" placeholder="100" required /></label>
      </div>
      {error && <p className="form-error" role="alert">{error}</p>}
      <button className="button button-primary full-button" disabled={saving}>{saving ? 'Saving event…' : '＋  Create event'}</button>
    </form>
  );
}

