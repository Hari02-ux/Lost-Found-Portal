import './StatsBar.css';

export default function StatsBar({ items }) {
  const total = items.length;
  const lost = items.filter((i) => i.status === 'LOST').length;
  const found = items.filter((i) => i.status === 'FOUND').length;

  return (
    <div className="stats-bar">
      <div className="stat-item">
        <span className="stat-value">{total}</span>
        <span className="stat-label">Total Items</span>
      </div>
      <div className="stat-divider" />
      <div className="stat-item">
        <span className="stat-value stat-lost">{lost}</span>
        <span className="stat-label">Lost</span>
      </div>
      <div className="stat-divider" />
      <div className="stat-item">
        <span className="stat-value stat-found">{found}</span>
        <span className="stat-label">Found</span>
      </div>
    </div>
  );
}
