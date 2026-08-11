import { useState, useMemo, useCallback } from 'react';
import { AnimatePresence } from 'framer-motion';
import Header from './components/Header';
import Hero from './components/Hero';
import SearchBar from './components/SearchBar';
import ResultsBar from './components/ResultsBar';
import PincodeGrid from './components/PincodeGrid';
import ZonesView from './components/ZonesView';
import StatsView from './components/StatsView';
import DetailModal from './components/DetailModal';
import Footer from './components/Footer';
import { BANGALORE_PINCODES } from './data/pincodes';

function App() {
  const [view, setView] = useState('explore');
  const [search, setSearch] = useState('');
  const [zone, setZone] = useState('all');
  const [layout, setLayout] = useState('grid');
  const [selected, setSelected] = useState(null);

  const filtered = useMemo(() => {
    let data = BANGALORE_PINCODES;
    if (zone !== 'all') {
      data = data.filter(p => p.zone === zone);
    }
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      data = data.filter(p =>
        p.pincode.includes(q) ||
        p.area.toLowerCase().includes(q) ||
        p.office.toLowerCase().includes(q) ||
        p.zone.toLowerCase().includes(q) ||
        p.division.toLowerCase().includes(q)
      );
    }
    return data;
  }, [search, zone]);

  const handleSelect = useCallback((item) => setSelected(item), []);
  const handleClose = useCallback(() => setSelected(null), []);

  return (
    <>
      <Header view={view} onViewChange={setView} />

      {view === 'explore' && (
        <>
          <Hero />
          <SearchBar search={search} onSearch={setSearch} zone={zone} onZone={setZone} />
          <ResultsBar count={filtered.length} layout={layout} onLayout={setLayout} />
          <PincodeGrid items={filtered} layout={layout} onSelect={handleSelect} />
        </>
      )}

      {view === 'zones' && <ZonesView onSelect={handleSelect} />}
      {view === 'stats' && <StatsView />}

      <AnimatePresence>
        {selected && <DetailModal item={selected} onClose={handleClose} />}
      </AnimatePresence>

      <Footer />
    </>
  );
}

export default App;
