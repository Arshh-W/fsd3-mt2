function formatDate(value) {
  return new Date(value).toLocaleString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit'
  });
}

export default function EventList({ events, onDelete }) {
  if (!events.length) {
    return <div className="empty-state"><span className="empty-icon">◇</span><h3>No events yet</h3><p>Create your first campus event using the form.</p></div>;
  }

  return (
    <div className="event-list">
      {events.map((event) => (
        <article className="event-card" key={event._id}>
          <div className={`event-symbol symbol-${event.category.toLowerCase()}`}>{event.category === 'Hackathon' ? '</>' : event.category === 'Seminar' ? '◉' : event.category === 'Competition' ? '✳' : '✦'}</div>
          <div className="event-info">
            <span className="category-label">{event.category}</span>
            <h3>{event.title}</h3>
            <p>{event.description}</p>
            <div className="event-meta"><span>◷ {formatDate(event.eventDate)}</span><span>⌖ {event.venue}</span><span>♧ {event.maxParticipants} seats</span></div>
          </div>
          <button className="icon-button delete-button" onClick={() => onDelete(event._id)} aria-label={`Delete ${event.title}`} title="Delete event">×</button>
        </article>
      ))}
    </div>
  );
}

