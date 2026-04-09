import { useState, useEffect, useCallback } from 'react';
import { itemService } from '../services/itemService';
import toast from 'react-hot-toast';

export function useItems(filters = {}) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchItems = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await itemService.getAll(filters);
      setItems(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [JSON.stringify(filters)]);

  useEffect(() => {
    fetchItems();
  }, [fetchItems]);

  const deleteItem = async (id) => {
    const toastId = toast.loading('Deleting item...');
    try {
      await itemService.delete(id);
      setItems((prev) => prev.filter((item) => item.id !== id));
      toast.success('Item deleted successfully', { id: toastId });
    } catch (err) {
      toast.error(err.message || 'Failed to delete item', { id: toastId });
    }
  };

  return { items, loading, error, refetch: fetchItems, deleteItem };
}
