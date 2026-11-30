import { useEffect, useState } from 'react';
import api from '../api/axiosClient.js';

/**
 * Fetch paginated products with cancellation via AbortController when query params change.
 */
export default function useProductSearch(params, reloadKey = 0) {
  const [data, setData] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const q = params?.q ?? '';
  const category = params?.category ?? '';
  const status = params?.status ?? '';
  const page = params?.page ?? 1;
  const limit = params?.limit ?? 12;

  useEffect(() => {
    const controller = new AbortController();
    let active = true;

    async function load() {
      setLoading(true);
      setError('');
      try {
        const queryParams = { page, limit };
        if (q) queryParams.q = q;
        if (category) queryParams.category = category;
        if (status) queryParams.status = status;

        const res = await api.get('/products', {
          params: queryParams,
          signal: controller.signal,
        });
        if (!active) return;
        setData(res.data?.data || []);
        setTotal(res.data?.total ?? 0);
      } catch (err) {
        if (
          !active ||
          err.code === 'ERR_CANCELED' ||
          err.name === 'CanceledError' ||
          err.name === 'AbortError'
        ) {
          return;
        }
        setError(err.response?.data?.message || err.message || 'Không thể tải danh sách sản phẩm');
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    load();

    return () => {
      active = false;
      controller.abort();
    };
  }, [q, category, status, page, limit, reloadKey]);

  return { data, total, loading, error };
}

