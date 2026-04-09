import { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import toast from 'react-hot-toast';
import { itemService } from '../services/itemService';
import ItemForm from '../components/ItemForm';
import './FormPage.css';

export default function EditItemPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [item, setItem] = useState(null);
  const [fetching, setFetching] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    itemService.getById(id)
      .then(setItem)
      .catch((err) => {
        toast.error(err.message || 'Item not found');
        navigate('/');
      })
      .finally(() => setFetching(false));
  }, [id]);

  const handleSubmit = async (fields) => {
    setSaving(true);
    try {
      await itemService.update(id, fields);
      toast.success('Item updated successfully!');
      navigate('/');
    } catch (err) {
      toast.error(err.message || 'Failed to update item');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="form-page">
      <div className="container">
        <div className="form-page-inner animate-fade-in-up">
          <div className="form-page-header">
            <Link to="/" className="back-link">
              <ArrowLeft size={16} />
              Back to listings
            </Link>
            <div className="form-page-title-group">
              <h1 className="form-page-title">Edit Item</h1>
              <p className="form-page-subtitle">
                Update the details for this reported item.
              </p>
            </div>
          </div>

          <div className="form-card">
            {fetching ? (
              <div className="form-loading">
                <span className="spinner" />
                <span>Loading item…</span>
              </div>
            ) : item ? (
              <ItemForm
                initialValues={item}
                onSubmit={handleSubmit}
                submitLabel="Save Changes"
                loading={saving}
              />
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
