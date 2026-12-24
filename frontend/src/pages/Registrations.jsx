import { useEffect, useState } from 'react';
import RegistrationForm from '../components/RegistrationForm.jsx';
import { getEvents } from '../services/event.service.js';
import { createRegistration, getRegistrations } from '../services/registration.service.js';

function formatDate(value) {
  return new Date(value).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
}

export default function Registrations() {
  const [events, setEvents] = useState([]);
  const [registrations, setRegistrations] = useState([]);
  const [error, setError] = useState('');

  async function loadData() {
    try {
      const [availableEvents, allRegistrations] = await Promise.all([getEvents(), getRegistrations()]);
      setEvents(availableEvents);
      setRegistrations(allRegistrations);
      setError('');
    } catch (err) {
      setError(err.message);
    }
  }

  useEffect(() => { loadData(); }, []);

  async function handleRegister(registration) {
    const created = await createRegistration(registration);
    setRegistrations((current) => [created, ...current]);
  }

  return (
    <section>
      {error && <p className="error-banner" role="alert">{error}</p>}
      <div className="content-grid registration-grid">
        <div className="list-column">
          <div className="section-title section-title-inline"><div><div className="eyebrow">THE PEOPLE BEHIND IT</div><h2>Registered students <span className="count-pill">{registrations.length}</span></h2></div></div>
          {registrations.length ? <div className="table-wrap"><table><thead><tr><th>STUDENT</th><th>DEPARTMENT</th><th>EVENT</th><th>DATE</th></tr></thead><tbody>{registrations.map((registration) => <tr key={registration._id}><td><strong>{registration.studentName}</strong><span className="table-subtext">{registration.rollNumber} · {registration.email}</span></td><td>{registration.department}</td><td><strong>{registration.eventId?.title || 'Event removed'}</strong><span className="table-subtext">{registration.eventId?.category || ''}</span></td><td>{formatDate(registration.createdAt)}</td></tr>)}</tbody></table></div> : <div className="empty-state"><span className="empty-icon">◎</span><h3>The guest list starts here</h3><p>Student registrations will show up here.</p></div>}
        </div>
        <RegistrationForm events={events} onRegister={handleRegister} />
      </div>
    </section>
  );
}

