import { Search, LayoutGrid, BarChart3 } from 'lucide-react';

export default function Header({ view, onViewChange }) {
  return (
    <header className="header">
      <div className="header-inner">
        <a className="logo" onClick={() => onViewChange('explore')} role="button" tabIndex={0}>
          <div className="logo-mark">BL</div>
          <div className="logo-text">
            Pincode Explorer <span>/ Bengaluru</span>
          </div>
        </a>

        <nav className="nav-tabs">
          <button
            className={`nav-tab ${view === 'explore' ? 'active' : ''}`}
            onClick={() => onViewChange('explore')}
          >
            <Search /> <span>Explore</span>
          </button>
          <button
            className={`nav-tab ${view === 'zones' ? 'active' : ''}`}
            onClick={() => onViewChange('zones')}
          >
            <LayoutGrid /> <span>Zones</span>
          </button>
          <button
            className={`nav-tab ${view === 'stats' ? 'active' : ''}`}
            onClick={() => onViewChange('stats')}
          >
            <BarChart3 /> <span>Stats</span>
          </button>
        </nav>
      </div>
    </header>
  );
}
