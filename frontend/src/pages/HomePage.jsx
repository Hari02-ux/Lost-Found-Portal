import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Plus, RefreshCw } from 'lucide-react';
import { useItems } from '../hooks/useItems';
import { useDebounce } from '../hooks/useDebounce';
import SearchBar from '../components/SearchBar';
import ItemCard from '../components/ItemCard';
import StatsBar from '../components/StatsBar';
import EmptyState from '../components/EmptyState';
import { SkeletonGrid } from '../components/SkeletonCard';
import './HomePage.css';

export default function HomePage() {
  const [filters, setFilters] = useState({ keyword: '', status: '', category: '' });
  const debouncedKeyword = useDebounce(filters.keyword, 400);

  const apiParams = useMemo(() => {
    const p = {};
    if (debouncedKeyword) p.keyword = debouncedKeyword;
    if (filters.status) p.status = filters.status;
    return p;
  }, [debouncedKeyword, filters.status]);

  const { items, loading, error, refetch, deleteItem } = useItems(apiParams);

  const displayedItems = useMemo(() => {
    if (!filters.category) return items;
    return items.filter((i) => i.category === filters.category);
  }, [items, filters.category]);

  const updateFilter = (patch) => setFilters((prev) => ({ ...prev, ...patch }));

  return (
    <div className="home-page">
      <div className="container">

        {/* Hero */}
        <div className="hero animate-fade-in-up">
          <div className="hero-text">
            <h1 className="hero-title">
              Lost something?<br />
              <span className="hero-accent">We'll help you find it.</span>
            </h1>
            <p className="hero-subtitle">
              Browse reported lost and found items from your community. Report what you've lost or what you've found.
            </p>
          </div>
          <Link to="/add" className="btn btn-primary hero-cta">
            <Plus size={18} />
            Report an Item
          </Link>
        </div>

        {/* Stats */}
        {!loading && items.length > 0 && (
          <div className="section animate-fade-in">
            <StatsBar items={items} />
          </div>
        )}

        {/* Filters */}
        <div className="section">
          <div className="section-header">
            <h2 className="section-title">
              {loading ? 'Loading…' : `${displayedItems.length} item${displayedItems.length !== 1 ? 's' : ''}`}
            </h2>
            <button className="btn btn-ghost btn-icon" onClick={refetch} title="Refresh">
              <RefreshCw size={15} className={loading ? 'spin' : ''} />
            </button>
          </div>
          <SearchBar
            keyword={filters.keyword}
            status={filters.status}
            category={filters.category}
            onChange={updateFilter}
          />
        </div>

        {/* Error */}
        {error && !loading && (
          <div className="error-banner animate-fade-in">
            <span>⚠ {error}</span>
            <button className="btn btn-ghost btn-sm" onClick={refetch}>Retry</button>
          </div>
        )}

        {/* Content */}
        {loading ? (
          <SkeletonGrid count={6} />
        ) : displayedItems.length === 0 ? (
          <EmptyState
            title="No items found"
            message="Try adjusting your filters or be the first to report a lost or found item."
            action={<Link to="/add" className="btn btn-primary"><Plus size={15} />Report Item</Link>}
          />
        ) : (
          <div className="items-grid animate-fade-in">
            {displayedItems.map((item, i) => (
              <div key={item.id} style={{ animationDelay: `${i * 40}ms` }}>
                <ItemCard item={item} onDelete={deleteItem} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
