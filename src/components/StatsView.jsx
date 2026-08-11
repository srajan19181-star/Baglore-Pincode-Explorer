import { useMemo, useState, useEffect } from 'react';
import { MapPin, LayoutGrid, Building2, Activity } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { BANGALORE_PINCODES, ZONE_CONFIG } from '../data/pincodes';

export default function StatsView() {
  const stats = useMemo(() => {
    const total = BANGALORE_PINCODES.length;
    const zones = new Set(BANGALORE_PINCODES.map(p => p.zone));
    const offices = new Set(BANGALORE_PINCODES.map(p => p.office));
    const sorted = BANGALORE_PINCODES.map(p => parseInt(p.pincode)).sort((a, b) => a - b);

    const zoneCounts = {};
    BANGALORE_PINCODES.forEach(p => {
      zoneCounts[p.zone] = (zoneCounts[p.zone] || 0) + 1;
    });

    const chartData = Object.entries(zoneCounts)
      .sort((a, b) => b[1] - a[1])
      .map(([zone, count]) => ({
        zone,
        count,
        color: ZONE_CONFIG[zone].color,
      }));

    return {
      total,
      zoneCount: zones.size,
      officeCount: offices.size,
      range: `${sorted[0]} – ${sorted[sorted.length - 1]}`,
      chartData,
      zoneCounts,
    };
  }, []);

  // Animate bar widths
  const [barReady, setBarReady] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setBarReady(true), 150);
    return () => clearTimeout(t);
  }, []);

  const maxCount = Math.max(...Object.values(stats.zoneCounts));

  return (
    <>
      <div className="section-header">
        <h2>Statistics</h2>
        <p>An overview of Bangalore&rsquo;s postal network</p>
      </div>

      <div className="stats-layout">
        {/* Stat Tiles */}
        <div className="stats-grid">
          <div className="stat-tile">
            <div className="stat-tile-label"><MapPin /> Total Pincodes</div>
            <div className="stat-tile-value">{stats.total}</div>
          </div>
          <div className="stat-tile">
            <div className="stat-tile-label"><LayoutGrid /> Zones</div>
            <div className="stat-tile-value">{stats.zoneCount}</div>
          </div>
          <div className="stat-tile">
            <div className="stat-tile-label"><Building2 /> Post Offices</div>
            <div className="stat-tile-value">{stats.officeCount}</div>
          </div>
          <div className="stat-tile">
            <div className="stat-tile-label"><Activity /> Range</div>
            <div className="stat-tile-value small">{stats.range}</div>
          </div>
        </div>

        {/* Bar Chart using Recharts */}
        <div className="chart-card">
          <h3>Distribution by zone</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={stats.chartData} layout="vertical" margin={{ left: 16, right: 16, top: 4, bottom: 4 }}>
              <XAxis type="number" hide />
              <YAxis
                type="category"
                dataKey="zone"
                width={64}
                tick={{ fontSize: 13, fontWeight: 600, fill: '#57534e', fontFamily: 'DM Sans' }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                formatter={(value) => [`${value} pincodes`, 'Count']}
                contentStyle={{
                  background: '#fafaf9',
                  border: '1px solid #e7e5e4',
                  borderRadius: 5,
                  fontSize: 13,
                  fontFamily: 'DM Sans',
                  boxShadow: '0 4px 6px -1px rgba(12,10,9,0.06)',
                }}
                cursor={{ fill: 'rgba(12,10,9,0.02)' }}
              />
              <Bar dataKey="count" radius={[0, 3, 3, 0]} barSize={24}>
                {stats.chartData.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Manual Bar Breakdown */}
        <div className="chart-card">
          <h3>Zone breakdown</h3>
          {Object.entries(stats.zoneCounts)
            .sort((a, b) => b[1] - a[1])
            .map(([zone, count]) => {
              const pct = (count / maxCount) * 100;
              const cfg = ZONE_CONFIG[zone];
              return (
                <div className="bar-row" key={zone}>
                  <span className="bar-zone-label" style={{ color: cfg.color }}>{zone}</span>
                  <div className="bar-track">
                    <div
                      className="bar-fill"
                      style={{
                        width: barReady ? `${pct}%` : '0%',
                        background: cfg.color,
                      }}
                    >
                      <span className="bar-fill-text">{count}</span>
                    </div>
                  </div>
                </div>
              );
            })}
        </div>
      </div>
    </>
  );
}
