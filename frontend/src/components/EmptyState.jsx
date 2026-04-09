import { PackageSearch } from 'lucide-react';
import './EmptyState.css';

export default function EmptyState({ title = 'Nothing here yet', message = '', action }) {
  return (
    <div className="empty-state animate-fade-in">
      <div className="empty-icon">
        <PackageSearch size={32} />
      </div>
      <h3 className="empty-title">{title}</h3>
      {message && <p className="empty-message">{message}</p>}
      {action && (
        <div className="empty-action">{action}</div>
      )}
    </div>
  );
}
