import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json' },
  timeout: 10000,
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('authToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (res) => res,
  (err) => {
    const message =
      err.response?.data?.message ||
      err.response?.data ||
      err.message ||
      'Something went wrong';
    return Promise.reject(new Error(typeof message === 'string' ? message : JSON.stringify(message)));
  }
);

export const itemService = {
  getAll: (params = {}) => api.get('/items', { params }).then((r) => r.data),
  getById: (id) => api.get(`/items/${id}`).then((r) => r.data),
  create: (data) => {
    if (data.image) {
      const formData = new FormData();
      formData.append('name', data.name);
      formData.append('title', data.title);
      formData.append('description', data.description);
      formData.append('category', data.category);
      formData.append('location', data.location);
      formData.append('status', data.status);
      formData.append('contact', data.contact);
      formData.append('image', data.image);
      
      return axios.post('/api/items/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
        timeout: 10000,
      }).then((r) => r.data).catch(err => {
        const message = err.response?.data?.message || err.message || 'Upload failed';
        return Promise.reject(new Error(message));
      });
    }
    // Remove image fields from payload when not uploading a file
    const { image, imagePreview, ...payload } = data;
    return api.post('/items', payload).then((r) => r.data);
  },
  update: (id, data) => {
    if (data.image && data.image instanceof File) {
      const formData = new FormData();
      formData.append('name', data.name);
      formData.append('title', data.title);
      formData.append('description', data.description);
      formData.append('category', data.category);
      formData.append('location', data.location);
      formData.append('status', data.status);
      formData.append('contact', data.contact);
      formData.append('image', data.image);
      
      return axios.put(`/api/items/${id}/upload`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
        timeout: 10000,
      }).then((r) => r.data).catch(err => {
        const message = err.response?.data?.message || err.message || 'Upload failed';
        return Promise.reject(new Error(message));
      });
    }
    // Remove image fields from payload
    const { image, imagePreview, ...payload } = data;
    return api.put(`/items/${id}`, payload).then((r) => r.data);
  },
  delete: (id) => api.delete(`/items/${id}`).then((r) => r.data),
};

export default api;
