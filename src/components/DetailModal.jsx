import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { X, ExternalLink } from 'lucide-react';
import { ZONE_CONFIG, AREA_LANDMARKS } from '../data/pincodes';

export default function DetailModal({ item, onClose }) {
  const zone = ZONE_CONFIG[item.zone];
  const landmarks = AREA_LANDMARKS[item.pincode] || [];

  // Lock body scroll
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  // Close on Escape
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  const mapsUrl = `https://www.google.com/maps/search/${encodeURIComponent(item.area + ' Bangalore ' + item.pincode)}`;

  return (
    <motion.div
      className="modal-backdrop"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.15 }}
    >
      <motion.div
        className="modal-box"
        initial={{ opacity: 0, y: 8, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 8, scale: 0.98 }}
        transition={{ duration: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
      >
        <button className="modal-close-btn" onClick={onClose} aria-label="Close">
          <X size={16} />
        </button>

        <div className="modal-body">
          <div className="modal-pincode">{item.pincode}</div>
          <div className="modal-area-name">{item.area}</div>
          <div className="modal-office-name">{item.office}</div>

          <div className="detail-rows">
            <div className="detail-row">
              <span className="detail-row-label">Zone</span>
              <span className="detail-row-value" style={{ color: zone.color }}>
                {item.zone} Bangalore
              </span>
            </div>
            <div className="detail-row">
              <span className="detail-row-label">Office Type</span>
              <span className="detail-row-value">
                {item.type === 'H.O' ? 'Head Office' : 'Sub Office'}
              </span>
            </div>
            <div className="detail-row">
              <span className="detail-row-label">Delivery</span>
              <span className="detail-row-value">{item.delivery}</span>
            </div>
            <div className="detail-row">
              <span className="detail-row-label">District</span>
              <span className="detail-row-value">{item.district}</span>
            </div>
            <div className="detail-row">
              <span className="detail-row-label">Division</span>
              <span className="detail-row-value">{item.division}</span>
            </div>
            <div className="detail-row">
              <span className="detail-row-label">State</span>
              <span className="detail-row-value">Karnataka</span>
            </div>

            {landmarks.length > 0 && (
              <div className="detail-row" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: 8 }}>
                <span className="detail-row-label">Nearby landmarks</span>
                <div className="landmark-tags">
                  {landmarks.map(l => (
                    <span className="landmark-tag" key={l}>{l}</span>
                  ))}
                </div>
              </div>
            )}
          </div>

          <a
            className="modal-maps-btn"
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <ExternalLink /> View on Google Maps
          </a>
        </div>
      </motion.div>
    </motion.div>
  );
}
