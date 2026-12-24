import { useState } from 'react';
import Navbar from './components/Navbar.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Events from './pages/Events.jsx';
import Registrations from './pages/Registrations.jsx';

const pageTitles = {
  dashboard: 'Dashboard',
  events: 'Manage events',
  registrations: 'Student registrations'
};

export default function App() {
  const [page, setPage] = useState('dashboard');

  return (
    <div className="app-shell">
      <Navbar currentPage={page} onNavigate={setPage} />
      <main className="main-content">
        <div className="page-heading">
          <div className="eyebrow">CAMPUS EVENT REGISTRATION SYSTEM</div>
          <h1>{pageTitles[page]}</h1>
          <p>Bring your campus community together, one event at a time.</p>
        </div>
        {page === 'dashboard' && <Dashboard onNavigate={setPage} />}
        {page === 'events' && <Events />}
        {page === 'registrations' && <Registrations />}
        <footer className="site-footer">
          <span>Campus Events</span>
          <span>Student Name · Roll No.</span>
        </footer>
      </main>
    </div>
  );
}

