import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import toast from 'react-hot-toast';
import { itemService } from '../services/itemService';
import ItemForm from '../components/ItemForm';
import './FormPage.css';

export default function AddItemPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (fields) => {
    setLoading(true);
    try {
      await itemService.create(fields);
      toast.success('Item reported successfully!');
      navigate('/');
    } catch (err) {
      toast.error(err.message || 'Failed to submit item');
    } finally {
      setLoading(false);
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
              <h1 className="form-page-title">Report an Item</h1>
              <p className="form-page-subtitle">
                Fill in the details below to report a lost or found item.
              </p>
            </div>
          </div>

          <div className="form-card">
            <ItemForm
              onSubmit={handleSubmit}
              submitLabel="Submit Report"
              loading={loading}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
