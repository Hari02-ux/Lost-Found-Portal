import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Phone, Tag, User, Pencil, Trash2, AlertTriangle } from 'lucide-react';
import './ItemCard.css';

export default function ItemCard({ item, onDelete }) {
  const navigate = useNavigate();
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const handleDelete = async () => {
    if (!confirmDelete) {
      setConfirmDelete(true);
      setTimeout(() => setConfirmDelete(false), 3000);
      return;
    }
    setDeleting(true);
    await onDelete(item.id);
    setDeleting(false);
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    return new Date(dateStr).toLocaleDateString('en-US', {
      month: 'short', day: 'numeric', year: 'numeric',
    });
  };

  return (
    <div className="item-card animate-fade-in-up">
      <div className="item-card-header">
        <span className={`badge badge-${item.status?.toLowerCase()}`}>
          <span className="badge-dot" />
          {item.status}
        </span>
        <span className="item-date">{formatDate(item.createdAt)}</span>
      </div>

      {item.imageData && (
        <div className="item-image-container">
          <img src={item.imageData} alt={item.title} className="item-image" />
        </div>
      )}

      <h3 className="item-title">{item.title}</h3>
      <p className="item-description">{item.description}</p>

      <div className="item-meta">
        {item.name && (
          <div className="meta-chip">
            <User size={12} />
            {item.name}
          </div>
        )}
        {item.category && (
          <div className="meta-chip">
            <Tag size={12} />
            {item.category}
          </div>
        )}
        {item.location && (
          <div className="meta-chip">
            <MapPin size={12} />
            {item.location}
          </div>
        )}
        {item.contact && (
          <div className="meta-chip">
            <Phone size={12} />
            {item.contact}
          </div>
        )}
      </div>

      <div className="item-card-footer">
        <button
          className="btn btn-ghost btn-sm"
          onClick={() => navigate(`/edit/${item.id}`)}
        >
          <Pencil size={13} />
          Edit
        </button>

        <button
          className={`btn btn-sm ${confirmDelete ? 'btn-confirm-delete' : 'btn-danger'}`}
          onClick={handleDelete}
          disabled={deleting}
        >
          {deleting ? (
            <span className="spinner" style={{ width: 13, height: 13 }} />
          ) : confirmDelete ? (
            <>
              <AlertTriangle size={13} />
              Confirm?
            </>
          ) : (
            <>
              <Trash2 size={13} />
              Delete
            </>
          )}
        </button>
      </div>
    </div>
  );
}
