import { Search, X } from 'lucide-react';
import './SearchBar.css';

const CATEGORIES = ['Electronics', 'Clothing', 'Accessories', 'Documents', 'Keys', 'Wallet', 'Bag', 'Pet', 'Other'];

export default function SearchBar({ keyword, status, category, onChange }) {
  const clear = () => onChange({ keyword: '', status: '', category: '' });
  const hasFilters = keyword || status || category;

  return (
    <div className="search-bar">
      <div className="search-input-wrap">
        <Search size={16} className="search-icon" />
        <input
          type="text"
          className="search-input"
          placeholder="Search by title, description, location…"
          value={keyword}
          onChange={(e) => onChange({ keyword: e.target.value })}
        />
        {hasFilters && (
          <button className="search-clear" onClick={clear} title="Clear filters">
            <X size={14} />
          </button>
        )}
      </div>

      <div className="filter-group">
        <select
          className="filter-select"
          value={status}
          onChange={(e) => onChange({ status: e.target.value })}
        >
          <option value="">All Status</option>
          <option value="LOST">Lost</option>
          <option value="FOUND">Found</option>
        </select>

        <select
          className="filter-select"
          value={category}
          onChange={(e) => onChange({ category: e.target.value })}
        >
          <option value="">All Categories</option>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>
    </div>
  );
}
