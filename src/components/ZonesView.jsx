import { useMemo } from 'react';
import { BANGALORE_PINCODES, ZONE_CONFIG } from '../data/pincodes';

export default function ZonesView({ onSelect }) {
  const zones = useMemo(() => {
    const grouped = {};
    BANGALORE_PINCODES.forEach(p => {
      if (!grouped[p.zone]) grouped[p.zone] = [];
      grouped[p.zone].push(p);
    });
    return Object.entries(grouped);
  }, []);

  return (
    <>
      <div className="section-header">
        <h2>Zones</h2>
        <p>Pincodes grouped by geographic region</p>
      </div>

      <div className="zones-layout">
        {zones.map(([zoneName, pincodes]) => {
          const cfg = ZONE_CONFIG[zoneName];
          return (
            <div className="zone-card" key={zoneName}>
              <div className="zone-card-head">
                <div className="zone-card-name">
                  <div className="zone-card-dot" style={{ background: cfg.color }} />
                  <h3>{zoneName} Bangalore</h3>
                </div>
                <span className="zone-card-count">{pincodes.length}</span>
              </div>
              <div className="zone-card-tags">
                {pincodes.map(p => (
                  <button
                    className="zone-tag"
                    key={p.pincode}
                    onClick={() => onSelect(p)}
                    title={p.area}
                  >
                    {p.pincode}
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
