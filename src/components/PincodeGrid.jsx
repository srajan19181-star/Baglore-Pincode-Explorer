import { motion } from 'framer-motion';
import { Building2, MapPin, SearchX } from 'lucide-react';
import { ZONE_CONFIG, AREA_LANDMARKS } from '../data/pincodes';

function PincodeCard({ item, index, onSelect }) {
  const zone = ZONE_CONFIG[item.zone];
  const landmarks = AREA_LANDMARKS[item.pincode];

  return (
    <motion.div
      className="pincode-card"
      onClick={() => onSelect(item)}
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, delay: Math.min(index * 0.02, 0.4) }}
      layout
    >
      <div className="card-top">
        <div className="card-pincode">{item.pincode}</div>
        <span className="zone-badge" style={{ background: zone.bg, color: zone.text }}>
          <span className="zone-badge-dot" style={{ background: zone.color }} />
          {item.zone}
        </span>
      </div>

      <div className="card-area">{item.area}</div>
      <div className="card-office">{item.office}</div>

      <div className="card-footer">
        <span className="card-meta">
          <Building2 />
          {item.type === 'H.O' ? 'Head Office' : 'Sub Office'}
        </span>
        <span className="card-meta">
          <MapPin />
          {item.division}
        </span>
        {landmarks && (
          <span className="card-meta" style={{ marginLeft: 'auto' }}>
            {landmarks[0]}
          </span>
        )}
      </div>
    </motion.div>
  );
}

export default function PincodeGrid({ items, layout, onSelect }) {
  if (items.length === 0) {
    return (
      <div className="empty-state">
        <SearchX size={48} strokeWidth={1.5} />
        <h3>No pincodes found</h3>
        <p>Try a different search or clear the zone filter</p>
      </div>
    );
  }

  return (
    <div className={`card-grid ${layout}`}>
      {items.map((item, i) => (
        <PincodeCard key={item.pincode} item={item} index={i} onSelect={onSelect} />
      ))}
    </div>
  );
}
