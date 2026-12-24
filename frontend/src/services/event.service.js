const API_URL = import.meta.env.VITE_API_URL || '/api';

async function request(path, options = {}) {
  const response = await fetch(`${API_URL}${path}`, {
    headers: { 'Content-Type': 'application/json', ...options.headers },
    ...options
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || 'The request could not be completed.');
  return data;
}

export function getEvents() {
  return request('/events');
}

export function createEvent(event) {
  return request('/events', { method: 'POST', body: JSON.stringify(event) });
}

export function deleteEvent(id) {
  return request(`/events/${id}`, { method: 'DELETE' });
}

