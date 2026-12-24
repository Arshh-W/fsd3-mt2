import { useState } from 'react';

const initialForm = { studentName: '', rollNumber: '', email: '', department: '', eventId: '' };

export default function RegistrationForm({ events, onRegister }) {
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
      await onRegister(form);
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
        <div><div className="eyebrow">SAVE YOUR SPOT</div><h2>Student details</h2></div>
        <span className="step-number">01</span>
      </div>
      <label>Full name<input name="studentName" value={form.studentName} onChange={updateField} placeholder="Your name" required /></label>
      <div className="field-row">
        <label>Roll number<input name="rollNumber" value={form.rollNumber} onChange={updateField} placeholder="e.g. CSE24001" required /></label>
        <label>Department<input name="department" value={form.department} onChange={updateField} placeholder="e.g. Computer Science" required /></label>
      </div>
      <label>Email address<input name="email" type="email" value={form.email} onChange={updateField} placeholder="you@college.edu" required /></label>
      <label>Choose an event<select name="eventId" value={form.eventId} onChange={updateField} required><option value="">Select an available event</option>{events.map((event) => <option key={event._id} value={event._id}>{event.title} · {event.category}</option>)}</select></label>
      {error && <p className="form-error" role="alert">{error}</p>}
      <button className="button button-primary full-button" disabled={saving || !events.length}>{saving ? 'Registering…' : events.length ? 'Complete registration  →' : 'No events available'}</button>
    </form>
  );
}

