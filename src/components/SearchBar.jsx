import { Search } from 'lucide-react';

const ZONES = ['all', 'North', 'South', 'East', 'West', 'Central'];

export default function SearchBar({ search, onSearch, zone, onZone }) {
  return (
    <div className="search-area">
      <div className="search-box">
        <Search />
        <input
          className="search-input"
          type="text"
          placeholder="Search by pincode, area, or post office…"
          value={search}
          onChange={e => onSearch(e.target.value)}
          id="search-input"
        />
      </div>

      <div className="zone-chips">
        {ZONES.map(z => (
          <button
            key={z}
            className={`zone-chip ${zone === z ? 'active' : ''}`}
            onClick={() => onZone(z)}
          >
            {z === 'all' ? 'All zones' : z}
          </button>
        ))}
      </div>
    </div>
  );
}
