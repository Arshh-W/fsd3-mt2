const links = [
  { id: 'dashboard', label: 'Overview', symbol: '◫' },
  { id: 'events', label: 'Events', symbol: '◇' },
  { id: 'registrations', label: 'Registrations', symbol: '◎' }
];

export default function Navbar({ currentPage, onNavigate }) {
  return (
    <header className="topbar">
      <button className="brand" onClick={() => onNavigate('dashboard')} aria-label="Go to overview">
        <span className="brand-mark">C</span>
        <span>campus<span className="brand-light">/events</span></span>
      </button>
      <nav className="nav-links" aria-label="Main navigation">
        {links.map((link) => (
          <button
            key={link.id}
            className={`nav-link ${currentPage === link.id ? 'active' : ''}`}
            onClick={() => onNavigate(link.id)}
          >
            <span aria-hidden="true">{link.symbol}</span>
            {link.label}
          </button>
        ))}
      </nav>
      <div className="topbar-note"><span className="status-dot" /> Campus portal</div>
    </header>
  );
}

