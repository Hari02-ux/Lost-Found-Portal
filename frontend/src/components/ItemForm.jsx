import { useState } from 'react';
import './ItemForm.css';

const CATEGORIES = ['Electronics', 'Clothing', 'Accessories', 'Documents', 'Keys', 'Wallet', 'Bag', 'Pet', 'Other'];

const INITIAL = {
  name: '', title: '', description: '', category: '', location: '', status: '', contact: '', image: null, imagePreview: null,
};

function validate(fields) {
  const errs = {};
  if (!fields.name.trim()) errs.name = 'Name is required';
  if (!fields.title.trim()) errs.title = 'Title is required';
  else if (fields.title.trim().length < 3) errs.title = 'Title must be at least 3 characters';
  if (!fields.description.trim()) errs.description = 'Description is required';
  if (!fields.category) errs.category = 'Please select a category';
  if (!fields.location.trim()) errs.location = 'Location is required';
  if (!fields.status) errs.status = 'Please select a status';
  if (!fields.contact.trim()) errs.contact = 'Contact info is required';
  return errs;
}

export default function ItemForm({ initialValues = {}, onSubmit, submitLabel = 'Submit', loading = false }) {
  const [fields, setFields] = useState(() => {
    const mergedFields = { ...INITIAL, ...initialValues };
    if (initialValues.imageData && !initialValues.imagePreview) {
      mergedFields.imagePreview = initialValues.imageData;
    }
    return mergedFields;
  });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const set = (key, value) => {
    setFields((prev) => ({ ...prev, [key]: value }));
    if (touched[key]) {
      const errs = validate({ ...fields, [key]: value });
      setErrors((prev) => ({ ...prev, [key]: errs[key] }));
    }
  };

  const touch = (key) => {
    setTouched((prev) => ({ ...prev, [key]: true }));
    const errs = validate(fields);
    setErrors((prev) => ({ ...prev, [key]: errs[key] }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setFields((prev) => ({
          ...prev,
          image: file,
          imagePreview: event.target.result,
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate(fields);
    setErrors(errs);
    setTouched(Object.fromEntries(Object.keys(INITIAL).map((k) => [k, true])));
    if (Object.keys(errs).length > 0) return;
    onSubmit(fields);
  };

  const field = (key) => ({
    value: fields[key],
    onChange: (e) => set(key, e.target.value),
    onBlur: () => touch(key),
    className: `form-input${errors[key] ? ' error' : ''}`,
  });

  return (
    <form className="item-form" onSubmit={handleSubmit} noValidate>
      <div className="form-group">
        <label className="form-label">Your Name *</label>
        <input type="text" placeholder="Enter your full name" {...field('name')} />
        {errors.name && <span className="form-error">{errors.name}</span>}
      </div>

      <div className="form-row">
        <div className="form-group">
          <label className="form-label">Title *</label>
          <input type="text" placeholder="e.g. Black leather wallet" {...field('title')} />
          {errors.title && <span className="form-error">{errors.title}</span>}
        </div>

        <div className="form-group">
          <label className="form-label">Status *</label>
          <select {...field('status')} className={`form-select${errors.status ? ' error' : ''}`}>
            <option value="">Select status…</option>
            <option value="LOST">🔴 Lost</option>
            <option value="FOUND">🟢 Found</option>
          </select>
          {errors.status && <span className="form-error">{errors.status}</span>}
        </div>
      </div>

      <div className="form-group">
        <label className="form-label">Description *</label>
        <textarea
          placeholder="Describe the item in detail…"
          {...field('description')}
          className={`form-textarea${errors.description ? ' error' : ''}`}
        />
        {errors.description && <span className="form-error">{errors.description}</span>}
      </div>

      <div className="form-row">
        <div className="form-group">
          <label className="form-label">Category *</label>
          <select {...field('category')} className={`form-select${errors.category ? ' error' : ''}`}>
            <option value="">Select category…</option>
            {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
          {errors.category && <span className="form-error">{errors.category}</span>}
        </div>

        <div className="form-group">
          <label className="form-label">Location *</label>
          <input type="text" placeholder="e.g. Central Park, New York" {...field('location')} />
          {errors.location && <span className="form-error">{errors.location}</span>}
        </div>
      </div>

      <div className="form-group">
        <label className="form-label">Contact Info *</label>
        <input type="text" placeholder="Email or phone number" {...field('contact')} />
        {errors.contact && <span className="form-error">{errors.contact}</span>}
      </div>

      <div className="form-group">
        <label className="form-label">Item Image (Optional)</label>
        <input 
          type="file" 
          accept="image/*" 
          onChange={handleImageChange}
          className="form-input"
        />
        {fields.imagePreview && (
          <div className="image-preview">
            <img src={fields.imagePreview} alt="Preview" />
            <button 
              type="button" 
              onClick={() => setFields((prev) => ({ ...prev, image: null, imagePreview: null }))}
              className="btn-remove-image"
            >
              ✕ Remove
            </button>
          </div>
        )}
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading && <span className="spinner" />}
          {loading ? 'Saving…' : submitLabel}
        </button>
      </div>
    </form>
  );
}
