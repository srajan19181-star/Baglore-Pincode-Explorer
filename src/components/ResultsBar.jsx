import { LayoutGrid, List } from 'lucide-react';

export default function ResultsBar({ count, layout, onLayout }) {
  return (
    <div className="results-bar">
      <div className="results-count">
        <strong>{count}</strong> pincode{count !== 1 ? 's' : ''} found
      </div>
      <div className="layout-toggle">
        <button
          className={`layout-btn ${layout === 'grid' ? 'active' : ''}`}
          onClick={() => onLayout('grid')}
          aria-label="Grid view"
        >
          <LayoutGrid />
        </button>
        <button
          className={`layout-btn ${layout === 'list' ? 'active' : ''}`}
          onClick={() => onLayout('list')}
          aria-label="List view"
        >
          <List />
        </button>
      </div>
    </div>
  );
}
