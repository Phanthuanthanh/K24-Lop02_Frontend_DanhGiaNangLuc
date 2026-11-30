import { useEffect, useState } from 'react';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import api from '../api/axiosClient.js';
import ProductTable from '../components/ProductTable.jsx';
import useDebounce from '../hooks/useDebounce.js';
import useProductSearch from '../hooks/useProductSearch.js';

const PAGE_SIZE = 12;

function parsePage(rawPage) {
  const parsed = Number(rawPage);
  return Number.isInteger(parsed) && parsed >= 1 ? parsed : 1;
}

export default function ProductListPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();

  const urlQ = (searchParams.get('q') || '').trim();
  const urlCategory = searchParams.get('category') || '';
  const urlStatus = searchParams.get('status') || '';
  const rawPageParam = searchParams.get('page');
  const page = parsePage(rawPageParam);

  const [searchInput, setSearchInput] = useState(urlQ);
  const [syncedUrlQ, setSyncedUrlQ] = useState(urlQ);
  if (urlQ !== syncedUrlQ) {
    setSyncedUrlQ(urlQ);
    setSearchInput(urlQ);
  }

  const debouncedSearch = useDebounce(searchInput, 300);

  const [categories, setCategories] = useState([]);
  const [reloadCount, setReloadCount] = useState(0);

  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState('');
  const [toast, setToast] = useState('');

  const { data: products, total, loading, error } = useProductSearch(
    {
      q: urlQ,
      category: urlCategory,
      status: urlStatus,
      page,
      limit: PAGE_SIZE,
    },
    reloadCount,
  );

  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  const updateQueryParams = (updates, options = {}) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      Object.entries(updates).forEach(([key, value]) => {
        if (
          value === '' ||
          value === null ||
          value === undefined ||
          (key === 'page' && Number(value) <= 1)
        ) {
          next.delete(key);
        } else {
          next.set(key, String(value));
        }
      });
      return next;
    }, options);
  };

  useEffect(() => {
    if (location.state?.toast) {
      setToast(location.state.toast);
      navigate(`${location.pathname}${location.search}`, { replace: true, state: null });
    }
  }, [location.state, location.pathname, location.search, navigate]);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(''), 3500);
    return () => clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    let active = true;
    api
      .get('/categories')
      .then((res) => {
        if (active) setCategories(res.data || []);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  // Normalize invalid page params (e.g. page=-3 or page=abc) to page 1.
  useEffect(() => {
    if (rawPageParam !== null && String(page) !== rawPageParam) {
      updateQueryParams({ page: 1 }, { replace: true });
    }
  }, [rawPageParam, page]);

  // Clamp out-of-range page (e.g. page=999) when total is known.
  useEffect(() => {
    if (!loading && !error && total > 0 && page > totalPages) {
      updateQueryParams({ page: totalPages }, { replace: true });
    }
  }, [loading, error, total, page, totalPages]);

  // Commit debounced search term to URL only after typing pauses for 300ms.
  useEffect(() => {
    const trimmed = debouncedSearch.trim();
    if (debouncedSearch === searchInput && trimmed !== urlQ) {
      updateQueryParams({ q: trimmed, page: 1 });
    }
  }, [debouncedSearch, searchInput, urlQ]);

  const handleConfirmDelete = async () => {
    if (!deleteTarget || deleting) return;
    setDeleting(true);
    setDeleteError('');
    try {
      await api.delete(`/products/${deleteTarget.id}`);
      setDeleteTarget(null);
      setToast('Đã xoá sản phẩm');
      setReloadCount((c) => c + 1);
    } catch (err) {
      setDeleteError(err.response?.data?.message || 'Xoá sản phẩm thất bại');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <section>
      <div className="page-header">
        <h1 className="page-title">Sản phẩm</h1>
        <button
          type="button"
          data-testid="add-button"
          className="btn-primary"
          onClick={() => navigate('/products/new')}
        >
          Thêm sản phẩm
        </button>
      </div>

      <div className="toolbar">
        <input
          type="text"
          data-testid="search-input"
          className="search-input"
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          placeholder="Tìm theo tên hoặc SKU..."
          aria-label="Tìm kiếm sản phẩm"
        />

        <select
          data-testid="category-filter"
          className="filter-select"
          value={urlCategory}
          onChange={(e) => updateQueryParams({ category: e.target.value, page: 1 })}
          aria-label="Lọc theo danh mục"
        >
          <option value="">Tất cả</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.name}
            </option>
          ))}
        </select>

        <select
          data-testid="status-filter"
          className="filter-select"
          value={urlStatus}
          onChange={(e) => updateQueryParams({ status: e.target.value, page: 1 })}
          aria-label="Lọc theo trạng thái"
        >
          <option value="">Tất cả</option>
          <option value="active">Đang kinh doanh</option>
          <option value="inactive">Ngừng kinh doanh</option>
        </select>
      </div>

      {toast && (
        <div className="toast" data-testid="toast" role="status">
          {toast}
        </div>
      )}

      {loading && (
        <div className="state-box" data-testid="loading">
          Đang tải danh sách sản phẩm
        </div>
      )}

      {!loading && error && (
        <div className="alert-error" data-testid="error-message" role="alert">
          <span>{error}</span>
          <button
            type="button"
            data-testid="retry-button"
            className="btn-retry"
            onClick={() => setReloadCount((c) => c + 1)}
          >
            Thử lại
          </button>
        </div>
      )}

      {!loading && !error && products.length === 0 && (
        <div className="state-box" data-testid="empty-state">
          Không có sản phẩm nào
        </div>
      )}

      {!loading && !error && products.length > 0 && (
        <>
          <ProductTable
            products={products}
            categories={categories}
            onEdit={(product) => navigate(`/products/${product.id}/edit`)}
            onDelete={(product) => {
              setDeleteError('');
              setDeleteTarget(product);
            }}
          />

          <div className="pagination" data-testid="pagination">
            <button
              type="button"
              data-testid="page-prev"
              className="btn-page"
              disabled={page <= 1}
              onClick={() => updateQueryParams({ page: page - 1 })}
            >
              Trước
            </button>
            <span className="page-info" data-testid="page-current">
              {page} / {totalPages}
            </span>
            <button
              type="button"
              data-testid="page-next"
              className="btn-page"
              disabled={page >= totalPages}
              onClick={() => updateQueryParams({ page: page + 1 })}
            >
              Sau
            </button>
          </div>
        </>
      )}

      {deleteTarget && (
        <div className="modal-backdrop">
          <div className="modal-card" data-testid="confirm-dialog" role="dialog" aria-modal="true">
            <h2 className="modal-title">Xác nhận xoá sản phẩm</h2>
            <p className="modal-body">
              Bạn có chắc chắn muốn xoá <strong>{deleteTarget.name}</strong> ({deleteTarget.sku})?
            </p>
            {deleteError && <p className="field-error">{deleteError}</p>}
            <div className="modal-actions">
              <button
                type="button"
                data-testid="confirm-no"
                className="btn-secondary"
                disabled={deleting}
                onClick={() => setDeleteTarget(null)}
              >
                Huỷ
              </button>
              <button
                type="button"
                data-testid="confirm-yes"
                className="btn-danger"
                disabled={deleting}
                onClick={handleConfirmDelete}
              >
                {deleting ? 'Đang xoá' : 'Xoá'}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
