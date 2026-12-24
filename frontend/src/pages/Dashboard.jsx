import { useEffect, useState } from 'react';
import { getEvents } from '../services/event.service.js';
import { getRegistrations } from '../services/registration.service.js';

export default function Dashboard({ onNavigate }) {
  const [summary, setSummary] = useState({ events: [], registrations: [] });
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadSummary() {
      try {
        const [events, registrations] = await Promise.all([getEvents(), getRegistrations()]);
        setSummary({ events, registrations });
      } catch (err) {
        setError(err.message);
      }
    }
    loadSummary();
  }, []);

  const upcoming = [...summary.events]
    .filter((event) => new Date(event.eventDate) >= new Date())
    .sort((a, b) => new Date(a.eventDate) - new Date(b.eventDate))
    .slice(0, 3);

  return (
    <section>
      <div className="welcome-banner">
        <div className="welcome-copy">
          <span className="welcome-tag">YOUR CAMPUS, IN MOTION</span>
          <h2>Make room for<br />something <em>memorable.</em></h2>
          <p>Discover what's happening around campus and find your next great experience.</p>
          <button className="button button-light" onClick={() => onNavigate('events')}>Explore events <span>→</span></button>
        </div>
        <div className="welcome-art" aria-hidden="true"><div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" /><div className="art-core">✳</div><span className="art-note note-one">IDEAS</span><span className="art-note note-two">PEOPLE</span><span className="art-note note-three">POSSIBILITY</span></div>
        <span className="banner-index">01 — CAMPUS LIFE</span>
      </div>
      {error && <p className="error-banner" role="alert">{error}</p>}
      <div className="stats-grid">
        <article className="stat-card"><div className="stat-top"><span>ALL EVENTS</span><span className="stat-icon mint">◇</span></div><strong>{summary.events.length}</strong><p>Events on the calendar</p></article>
        <article className="stat-card"><div className="stat-top"><span>STUDENT SIGN-UPS</span><span className="stat-icon peach">◎</span></div><strong>{summary.registrations.length}</strong><p>Registrations received</p></article>
        <article className="stat-card stat-card-action"><div className="stat-top"><span>GET INVOLVED</span><span className="stat-icon lilac">↗</span></div><strong className="action-text">Your next<br />thing starts here.</strong><button className="text-button" onClick={() => onNavigate('registrations')}>Register for an event <span>→</span></button></article>
      </div>
      <section className="upcoming-section">
        <div className="section-title section-title-inline"><div><div className="eyebrow">DON'T MISS OUT</div><h2>Coming up</h2></div><button className="text-button" onClick={() => onNavigate('events')}>All events <span>→</span></button></div>
        {upcoming.length ? <div className="upcoming-list">{upcoming.map((event) => <article className="upcoming-item" key={event._id}><div className="date-chip"><span>{new Date(event.eventDate).toLocaleString(undefined, { month: 'short' }).toUpperCase()}</span><strong>{new Date(event.eventDate).getDate()}</strong></div><div className="upcoming-details"><span className="category-label">{event.category}</span><h3>{event.title}</h3><p>{event.venue} · {new Date(event.eventDate).toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' })}</p></div><span className="upcoming-arrow">↗</span></article>)}</div> : <div className="empty-inline">No upcoming events on the calendar yet.</div>}
      </section>
    </section>
  );
}

