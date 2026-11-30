import { categoryNames } from '../data/sample.js';

function formatPrice(price) {
  return `${Number(price).toLocaleString('vi-VN')} ₫`;
}

export default function ProductRow({ product, categories = [], onEdit, onDelete }) {
  const found = categories.find((c) => c.id === product.category);
  const categoryLabel = found
    ? found.name
    : categoryNames[product.category] || product.category;

  return (
    <tr data-testid="product-row">
      <td data-label="Tên" className="cell-name">{product.name}</td>
      <td data-label="SKU">{product.sku}</td>
      <td data-label="Danh mục">{categoryLabel}</td>
      <td data-label="Giá">{formatPrice(product.price)}</td>
      <td data-label="Tồn kho">
        {product.stock === 0 ? (
          <span className="out-of-stock">Tạm hết</span>
        ) : (
          product.stock
        )}
      </td>
      <td data-label="Trạng thái">
        <span
          data-testid="product-status"
          className={`status-badge ${
            product.status === 'active' ? 'status-active' : 'status-inactive'
          }`}
        >
          {product.status === 'active' ? 'Đang kinh doanh' : 'Ngừng kinh doanh'}
        </span>
      </td>
      <td data-label="Thao tác">
        <div className="action-buttons">
          <button
            type="button"
            data-testid="edit-button"
            className="btn-action btn-edit"
            onClick={() => onEdit && onEdit(product)}
          >
            Sửa
          </button>
          <button
            type="button"
            data-testid="delete-button"
            className="btn-action btn-delete"
            onClick={() => onDelete && onDelete(product)}
          >
            Xoá
          </button>
        </div>
      </td>
    </tr>
  );
}