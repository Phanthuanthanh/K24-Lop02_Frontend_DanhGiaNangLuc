# HƯỚNG DẪN CHI TIẾT A–Z TỪNG BƯỚC – BÀI THI OFFICE MART ADMIN (`officemart_admin`)

> Tài liệu này hướng dẫn **từng click chuột, từng file cần tạo/mở, và từng đoạn code hoàn chỉnh** cho **cả 2 Pha (Mục 4.1 -> 4.2 -> 4.3 -> Nộp bài 4.4)** đúng chuẩn đề thi số 01.
>
> **Nhớ quy tắc:**
> - **Pha 1 (0–90 phút — Mục 4.1 & 4.2):** Mức **AI-0 (không dùng AI)**, chỉ xem tài liệu chính thức & **Phụ lục 1, 2, 3** của đề. Nộp mã commit **`P2:`** lên Portal **trước phút 90**.
> - **Pha 2 (90–150 phút — Mục 4.3):** Mức **AI-2 (được dùng AI)**, phải ghi nhật ký ở Mục `4.3.5`. Nộp **link repo** lên Portal khi kết thúc (`P3:`).

---

## BƯỚC 0: MỞ ĐÚNG THƯ MỤC & BẬT 2 TERMINAL (PHÚT 0 – 5)

### 0.1. Mở VS Code đúng chỗ
1. Giải nén file `starter-kit.zip` của đề.
2. Mở **VS Code** -> bấm menu **`File`** (góc trên trái) -> **`Open Folder...`** -> chọn đúng thư mục **`starter-kit`** (bên trong có `bai_lam.md` và `officemart_admin`).
3. Bấm menu **`File`** -> tick vào **`Auto Save`** (tự lưu file khi gõ, khỏi quên `Ctrl + S`).

### 0.2. Đổi Terminal sang Command Prompt (tránh lỗi PowerShell Windows)
1. Bấm menu **`Terminal`** -> **`New Terminal`** (hoặc `Ctrl + ~`).
2. Nhìn góc phải thanh Terminal: bấm **mũi tên nhỏ cạnh dấu `+`** -> chọn **`Command Prompt`** -> bấm biểu tượng **thùng rác** tắt tab PowerShell cũ đi.

### 0.3. Mở 2 Terminal chạy API và Web (không bao giờ lỗi `ENOENT`)
1. Ở cột **Explorer** bên trái VS Code, mở rộng `starter-kit` -> tìm thư mục **`officemart_admin`**.
2. **Chuột phải vào `officemart_admin`** -> chọn **`Open in Integrated Terminal`**.
   - Kiểm tra dòng nhắc lệnh thấy đuôi là `...\officemart_admin>` là đúng.
   - Nếu chưa có `node_modules` thì gõ `npm install` rồi Enter trước. Sau đó gõ:
     ```bat
     npm run api
     ```
   - Thấy dòng `API mock OfficeMart chạy tại http://localhost:3001/api` -> **ĐỂ IM TAB NÀY, KHÔNG GÕ GÌ THÊM VÀO ĐÂY NỮA**.
3. **Chuột phải vào `officemart_admin` lần nữa** -> chọn **`Open in Integrated Terminal`** (mở Terminal thứ 2).
   - Gõ:
     ```bat
     npm run dev
     ```
   - Giữ **`Ctrl` + bấm chuột trái** vào `http://localhost:5173` để mở Chrome.
   - *(Lúc chưa code gì, web hiện dòng `"Bắt đầu làm bài tại đây."` là môi trường đã chạy ngon lành).*

---

## BƯỚC 1: TẠO REPO GITHUB & KHỞI TẠO GIT (PHÚT 5 – 10)

### 1.1. Tạo Repository trên GitHub
1. Mở GitHub -> bấm **`+`** góc trên phải -> **`New repository`**.
2. Ô **Repository name**: đặt **đúng cú pháp đề bài** (`[Tên Lớp]_Frontend_DanhGiaNangLuc`, vd: `K24-CNTT2_Frontend_DanhGiaNangLuc`).
3. Chọn **Public**, **KHÔNG** tick `Add a README file` hay `.gitignore`. Bấm **`Create repository`**.
4. Copy link HTTPS của repo (vd `https://github.com/<user>/<ten-repo>.git`).

### 1.2. Khởi tạo Git ở đúng gốc `starter-kit`
> **Quan trọng:** Phải chạy lệnh Git ở **`...\starter-kit>`** (thư mục chứa `bai_lam.md` và `officemart_admin`), **KHÔNG** đứng ở thư mục cha bên ngoài và **KHÔNG** đứng bên trong `officemart_admin`.

1. Mở Terminal thứ 3 (nhấn `+` trong vùng Terminal, nếu đang ở `officemart_admin>` thì gõ `cd ..` để ra `...\starter-kit>`).
2. Chạy lần lượt:
   ```bat
   git init
   git branch -M main
   git remote add origin LINK_REPO_VUA_COPY
   ```
3. Kiểm tra tên/email Git: `git config user.name`. Nếu trống thì cài nhanh:
   ```bat
   git config user.name "Ten Cua Ban"
   git config user.email "email_github@gmail.com"
   ```

### 1.3. Điền thông tin đầu file `bai_lam.md`
Click mở **`bai_lam.md`** ở cột Explorer bên trái, điền trước:
- `Mã đề`, `Họ tên`, `Lớp`, `Link repository`, `Hệ điều hành: Windows`, `Phiên bản Node.js` (gõ `node -v` ở terminal để lấy).

---

## BƯỚC 2: MỞ ĐỌC 4 FILE MẪU TRƯỚC KHI CODE (3 PHÚT)

Click mở 4 file sau trong **`officemart_admin`**:
1. **`public/mockup/desktop.png`** & **`public/mockup/mobile.png`**: Xem giao diện, thứ tự cột, màu badge, chữ `Hết hàng`, card mobile.
2. **`src/data/sample.js`**: Xem object mẫu (`id`, `name`, `sku`, `category`, `price`, `stock`, `status`, `createdAt`) và export (`categoryNames`, `sampleProducts`).
3. **`tu_kiem_tra/tu_kiem_tra.test.jsx`**: Xem test mẫu kiểm tra `src/components/ProductTable.jsx`, `product-row`, `product-status`.
4. **`src/api/axiosClient.js`**: Xem biến `api` (đã có `baseURL: '/api'`).

> **Tuyệt đối KHÔNG SỬA:** `package.json`, `vite.config.js`, `src/main.jsx`, `src/api/axiosClient.js`, `src/data/sample.js`, `mock-api/*`, `tu_kiem_tra/*`, `src/ai/useProductSearch_ai.js`.

---

## BƯỚC 3: PHA 1 – MỤC 4.1: GIAO DIỆN DANH SÁCH TĨNH (`P1:`)

### 3.1. Tạo `src/components/ProductRow.jsx`
Di chuột lên thư mục **`officemart_admin/src/components`** -> bấm icon **New File** -> gõ **`ProductRow.jsx`** -> Enter:
```jsx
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
          <span className="out-of-stock">Hết hàng</span>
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
          {product.status === 'active' ? 'Đang bán' : 'Ngừng bán'}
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
```

### 3.2. Tạo `src/components/ProductTable.jsx`
Di chuột lên **`officemart_admin/src/components`** -> bấm **New File** -> gõ **`ProductTable.jsx`** -> Enter:
```jsx
import ProductRow from './ProductRow.jsx';

export default function ProductTable({ products = [], categories = [], onEdit, onDelete }) {
  return (
    <div className="table-wrapper">
      <table className="product-table" data-testid="product-table">
        <thead>
          <tr>
            <th>Tên</th>
            <th>SKU</th>
            <th>Danh mục</th>
            <th>Giá</th>
            <th>Tồn kho</th>
            <th>Trạng thái</th>
            <th>Thao tác</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <ProductRow
              key={product.id}
              product={product}
              categories={categories}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}
```

### 3.3. Tạo `src/pages/ProductListPage.jsx` (tạm dùng `sample.js`)
Di chuột lên **`officemart_admin/src/pages`** -> bấm **New File** -> gõ **`ProductListPage.jsx`** -> Enter:
```jsx
import ProductTable from '../components/ProductTable.jsx';
import sampleProducts from '../data/sample.js';

const initialProducts = [...sampleProducts].sort((a, b) =>
  b.createdAt.localeCompare(a.createdAt),
);

export default function ProductListPage() {
  return (
    <section>
      <div className="page-header">
        <h1 className="page-title">Sản phẩm</h1>
        <button type="button" data-testid="add-button" className="btn-primary">
          Thêm sản phẩm
        </button>
      </div>

      <ProductTable products={initialProducts} />
    </section>
  );
}
```

### 3.4. Sửa `src/App.jsx`
Click mở **`officemart_admin/src/App.jsx`**, xoá hết nội dung cũ và thay bằng:
```jsx
import { Navigate, Route, Routes } from 'react-router-dom';
import ProductListPage from './pages/ProductListPage.jsx';

export default function App() {
  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="topbar-inner">
          <span className="brand">OfficeMart Admin</span>
        </div>
      </header>

      <main className="main-container">
        <Routes>
          <Route path="/" element={<Navigate to="/products" replace />} />
          <Route path="/products" element={<ProductListPage />} />
          <Route path="*" element={<Navigate to="/products" replace />} />
        </Routes>
      </main>
    </div>
  );
}
```

### 3.5. Sửa `src/App.css`
Click mở **`officemart_admin/src/App.css`**, thay toàn bộ bằng:
```css
* {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
  color: #1f2937;
  background-color: #f4f5f7;
}

a {
  text-decoration: none;
}

.app-shell { min-height: 100vh; }

.topbar {
  background-color: #b91c1c;
  color: #ffffff;
  height: 52px;
  display: flex;
  align-items: center;
}

.topbar-inner {
  width: 100%;
  max-width: 1120px;
  margin: 0 auto;
  padding: 0 20px;
}

.brand { color: #ffffff; font-size: 18px; font-weight: 700; }

.main-container {
  max-width: 1120px;
  margin: 0 auto;
  padding: 24px 20px 40px;
}

.page-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 16px;
}

.page-title { margin: 0; font-size: 24px; font-weight: 700; color: #111827; }

.btn-primary {
  background-color: #b91c1c;
  color: #ffffff;
  border: 1px solid #b91c1c;
  border-radius: 6px;
  padding: 9px 16px;
  font-family: inherit;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
}

.btn-primary:hover { background-color: #991b1b; }

.table-wrapper {
  background-color: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  overflow: hidden;
}

.product-table { width: 100%; border-collapse: collapse; text-align: left; }
.product-table thead { background-color: #f9fafb; }
.product-table th, .product-table td {
  padding: 12px 16px;
  border-bottom: 1px solid #e5e7eb;
  font-size: 14px;
  vertical-align: middle;
}
.product-table th { font-weight: 600; color: #374151; }
.product-table tbody tr:last-child td { border-bottom: none; }
.cell-name { font-weight: 500; color: #111827; }
.out-of-stock { color: #dc2626; font-weight: 600; }

.status-badge {
  display: inline-block;
  padding: 3px 10px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 600;
  white-space: nowrap;
}
.status-active { background-color: #dcfce7; color: #15803d; }
.status-inactive { background-color: #e5e7eb; color: #4b5563; }

.action-buttons { display: inline-flex; gap: 8px; }
.btn-action {
  padding: 4px 10px;
  font-family: inherit;
  font-size: 13px;
  border-radius: 6px;
  background-color: #ffffff;
  cursor: pointer;
}
.btn-edit { border: 1px solid #d1d5db; color: #374151; }
.btn-edit:hover { background-color: #f3f4f6; }
.btn-delete { border: 1px solid #fca5a5; color: #dc2626; }
.btn-delete:hover { background-color: #fef2f2; }

/* Mobile dưới 768px: mỗi sản phẩm là 1 thẻ card xếp dọc */
@media (max-width: 767px) {
  .main-container { padding: 16px 12px 32px; }
  .table-wrapper { background: transparent; border: none; overflow: visible; }
  .product-table, .product-table tbody, .product-table tr, .product-table td {
    display: block;
    width: 100%;
  }
  .product-table thead { display: none; }
  .product-table tbody tr {
    background-color: #ffffff;
    border: 1px solid #e5e7eb;
    border-radius: 8px;
    padding: 10px 14px;
    margin-bottom: 12px;
  }
  .product-table td {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: 6px 0;
    border-bottom: none;
    text-align: right;
  }
  .product-table td::before {
    content: attr(data-label);
    color: #6b7280;
    font-weight: 400;
    text-align: left;
  }
  .product-table td.cell-name { font-weight: 600; }
}
```

### 3.6. Test Mục 4.1 & Commit **`P1:`**
1. Mở 1 terminal đứng ở **`...\officemart_admin>`** gõ:
   ```bat
   npm run tu-kiem-tra
   ```
   -> Phải thấy `Tests 3 passed (3)`.
2. Mở Chrome `http://localhost:5173` (tự nhảy sang `/products`):
   - Kiểm tra đủ 8 dòng, giá `1.290.000 ₫`, `Hết hàng` đỏ.
   - Bấm `F12` -> bấm icon điện thoại (`Ctrl + Shift + M`) -> nhập width **`375`** -> kiểm tra 8 card xếp dọc, **không thanh cuộn ngang**.
3. Click mở **`bai_lam.md`** -> đánh `[x]` mục `4.1.1` đến `4.1.4`.
4. Qua terminal đứng ở **`...\starter-kit>`** chạy:
   ```bat
   git status
   git add .
   git commit -m "P1: muc 4.1"
   git push -u origin main
   ```
   *(Nhìn `git status` phải chắc chắn không có `node_modules/`).*

---

## BƯỚC 4: PHA 1 – MỤC 4.2: THÊM, SỬA, XOÁ QUA API (`P2:`)

### 4.1. Tạo `src/pages/ProductFormPage.jsx`
Di chuột lên **`officemart_admin/src/pages`** -> bấm **New File** -> gõ **`ProductFormPage.jsx`** -> Enter:
```jsx
import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import api from '../api/axiosClient.js';

const SKU_REGEX = /^[A-Z]{3}-\d{4}$/;

const INITIAL_VALUES = {
  name: '',
  sku: '',
  category: '',
  price: '',
  stock: '',
  status: 'active',
};

function validateForm(values) {
  const errors = {};
  const name = values.name.trim();
  const sku = values.sku.trim();

  if (name.length < 3 || name.length > 100) {
    errors.name = 'Tên sản phẩm từ 3 đến 100 ký tự';
  }
  if (!SKU_REGEX.test(sku)) {
    errors.sku = 'SKU có dạng ABC-1234 (3 chữ in hoa, dấu gạch ngang, 4 chữ số)';
  }
  if (!values.category) {
    errors.category = 'Vui lòng chọn danh mục';
  }

  const price = Number(values.price);
  if (values.price === '' || Number.isNaN(price) || price <= 0) {
    errors.price = 'Giá phải lớn hơn 0';
  }

  const stock = Number(values.stock);
  if (values.stock === '' || !Number.isInteger(stock) || stock < 0) {
    errors.stock = 'Tồn kho là số nguyên không âm';
  }

  if (!['active', 'inactive'].includes(values.status)) {
    errors.status = 'Trạng thái không hợp lệ';
  }

  return errors;
}

export default function ProductFormPage() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();

  const [values, setValues] = useState(INITIAL_VALUES);
  const [categories, setCategories] = useState([]);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(isEdit);
  const [loadError, setLoadError] = useState('');
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function loadInitialData() {
      try {
        const catRes = await api.get('/categories');
        if (!cancelled) setCategories(catRes.data || []);

        if (isEdit) {
          setLoading(true);
          setLoadError('');
          const prodRes = await api.get(`/products/${id}`);
          if (!cancelled) {
            const p = prodRes.data;
            setValues({
              name: p.name ?? '',
              sku: p.sku ?? '',
              category: p.category ?? '',
              price: String(p.price ?? ''),
              stock: String(p.stock ?? ''),
              status: p.status ?? 'active',
            });
          }
        }
      } catch (err) {
        if (!cancelled && isEdit) {
          setLoadError(
            err.response?.status === 404
              ? 'Không tìm thấy sản phẩm'
              : err.response?.data?.message || 'Không thể tải thông tin sản phẩm',
          );
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadInitialData();
    return () => { cancelled = true; };
  }, [id, isEdit]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
    if (submitError) setSubmitError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;

    const nextErrors = validateForm(values);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setSubmitting(true);
    setSubmitError('');

    const payload = {
      name: values.name.trim(),
      sku: values.sku.trim(),
      category: values.category,
      price: Number(values.price),
      stock: Number(values.stock),
      status: values.status,
    };

    try {
      if (isEdit) {
        await api.put(`/products/${id}`, payload);
        navigate('/products', { state: { toast: 'Đã cập nhật sản phẩm' } });
      } else {
        await api.post('/products', payload);
        navigate('/products', { state: { toast: 'Đã thêm sản phẩm' } });
      }
    } catch (err) {
      const apiErr = err.response?.data;
      if (apiErr?.field) {
        setErrors((prev) => ({ ...prev, [apiErr.field]: apiErr.message }));
      } else {
        setSubmitError(apiErr?.message || 'Lưu sản phẩm thất bại, vui lòng thử lại');
      }
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <div className="state-box" data-testid="loading">Đang tải thông tin sản phẩm...</div>;
  }

  if (loadError) {
    return (
      <div className="form-card">
        <div className="alert-error" data-testid="error-message" role="alert">
          <span>{loadError}</span>
        </div>
        <Link to="/products" className="btn-secondary">Quay lại danh sách</Link>
      </div>
    );
  }

  return (
    <section>
      <div className="page-header">
        <h1 className="page-title">{isEdit ? 'Sửa sản phẩm' : 'Thêm sản phẩm'}</h1>
        <Link to="/products" className="btn-secondary">Quay lại</Link>
      </div>

      <form className="form-card" data-testid="product-form" onSubmit={handleSubmit} noValidate>
        {submitError && (
          <div className="alert-error" data-testid="error-message" role="alert">
            <span>{submitError}</span>
          </div>
        )}

        <div className="form-group">
          <label htmlFor="name">Tên sản phẩm</label>
          <input id="name" name="name" type="text" value={values.name} onChange={handleChange} placeholder="VD: Bàn phím cơ K87" />
          {errors.name && <p className="field-error" data-testid="field-error-name">{errors.name}</p>}
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="sku">SKU</label>
            <input id="sku" name="sku" type="text" value={values.sku} onChange={handleChange} placeholder="VD: KEY-0001" />
            {errors.sku && <p className="field-error" data-testid="field-error-sku">{errors.sku}</p>}
          </div>

          <div className="form-group">
            <label htmlFor="category">Danh mục</label>
            <select id="category" name="category" value={values.category} onChange={handleChange}>
              <option value="">-- Chọn danh mục --</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>{cat.name}</option>
              ))}
            </select>
            {errors.category && <p className="field-error" data-testid="field-error-category">{errors.category}</p>}
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="price">Giá (₫)</label>
            <input id="price" name="price" type="number" min="1" value={values.price} onChange={handleChange} placeholder="VD: 1290000" />
            {errors.price && <p className="field-error" data-testid="field-error-price">{errors.price}</p>}
          </div>

          <div className="form-group">
            <label htmlFor="stock">Tồn kho</label>
            <input id="stock" name="stock" type="number" min="0" step="1" value={values.stock} onChange={handleChange} placeholder="VD: 10" />
            {errors.stock && <p className="field-error" data-testid="field-error-stock">{errors.stock}</p>}
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="status">Trạng thái</label>
          <select id="status" name="status" value={values.status} onChange={handleChange}>
            <option value="active">Đang bán</option>
            <option value="inactive">Ngừng bán</option>
          </select>
          {errors.status && <p className="field-error" data-testid="field-error-status">{errors.status}</p>}
        </div>

        <div className="form-actions">
          <Link to="/products" className="btn-secondary">Huỷ</Link>
          <button type="submit" data-testid="submit-button" className="btn-primary" disabled={submitting}>
            {submitting ? 'Đang lưu...' : isEdit ? 'Cập nhật' : 'Lưu sản phẩm'}
          </button>
        </div>
      </form>
    </section>
  );
}
```

### 4.2. Sửa `src/App.jsx` (thêm route `/products/new` và `/products/:id/edit`)
Click mở **`officemart_admin/src/App.jsx`**, thay bằng:
```jsx
import { Link, Navigate, Route, Routes } from 'react-router-dom';
import ProductListPage from './pages/ProductListPage.jsx';
import ProductFormPage from './pages/ProductFormPage.jsx';

export default function App() {
  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="topbar-inner">
          <Link to="/products" className="brand">OfficeMart Admin</Link>
        </div>
      </header>

      <main className="main-container">
        <Routes>
          <Route path="/" element={<Navigate to="/products" replace />} />
          <Route path="/products" element={<ProductListPage />} />
          <Route path="/products/new" element={<ProductFormPage />} />
          <Route path="/products/:id/edit" element={<ProductFormPage />} />
          <Route path="*" element={<Navigate to="/products" replace />} />
        </Routes>
      </main>
    </div>
  );
}
```

### 4.3. Sửa `src/pages/ProductListPage.jsx` (gọi API, Xoá, Toast)
Click mở **`officemart_admin/src/pages/ProductListPage.jsx`**, xoá code cũ dùng `sample.js`, thay bằng:
```jsx
import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import api from '../api/axiosClient.js';
import ProductTable from '../components/ProductTable.jsx';

export default function ProductListPage() {
  const navigate = useNavigate();
  const location = useLocation();

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [reloadCount, setReloadCount] = useState(0);

  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState('');
  const [toast, setToast] = useState('');

  useEffect(() => {
    if (location.state?.toast) {
      setToast(location.state.toast);
      navigate(location.pathname, { replace: true, state: null });
    }
  }, [location.state, location.pathname, navigate]);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(''), 3500);
    return () => clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    let cancelled = false;
    api.get('/categories').then((res) => {
      if (!cancelled) setCategories(res.data || []);
    }).catch(() => {});
    return () => { cancelled = true; };
  }, []);

  useEffect(() => {
    let cancelled = false;
    async function loadProducts() {
      setLoading(true);
      setError('');
      try {
        const res = await api.get('/products', { params: { page: 1, limit: 10 } });
        if (!cancelled) setProducts(res.data?.data || []);
      } catch (err) {
        if (!cancelled) {
          setError(err.response?.data?.message || err.message || 'Không thể tải danh sách sản phẩm');
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    loadProducts();
    return () => { cancelled = true; };
  }, [reloadCount]);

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

      {toast && <div className="toast" data-testid="toast" role="status">{toast}</div>}
      {loading && <div className="state-box" data-testid="loading">Đang tải danh sách sản phẩm...</div>}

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
        <div className="state-box" data-testid="empty-state">Chưa có sản phẩm nào.</div>
      )}

      {!loading && !error && products.length > 0 && (
        <ProductTable
          products={products}
          categories={categories}
          onEdit={(product) => navigate(`/products/${product.id}/edit`)}
          onDelete={(product) => {
            setDeleteError('');
            setDeleteTarget(product);
          }}
        />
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
                {deleting ? 'Đang xoá...' : 'Xoá'}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
```

### 4.4. Bổ sung CSS cho Mục 4.2 vào `src/App.css`
Click mở **`officemart_admin/src/App.css`**, chèn các class dưới đây vào **ngay phía trên dòng `/* Mobile dưới 768px ... */`**:
```css
.btn-primary:disabled { opacity: 0.65; cursor: not-allowed; }

.btn-secondary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background-color: #ffffff;
  color: #374151;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  padding: 8px 14px;
  font-family: inherit;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
}
.btn-secondary:hover:not(:disabled) { background-color: #f9fafb; }

.btn-danger {
  background-color: #dc2626;
  color: #ffffff;
  border: 1px solid #dc2626;
  border-radius: 6px;
  padding: 8px 16px;
  font-family: inherit;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
}
.btn-danger:hover:not(:disabled) { background-color: #b91c1c; }

.toast {
  background-color: #ecfdf5;
  border: 1px solid #a7f3d0;
  color: #065f46;
  padding: 10px 14px;
  border-radius: 8px;
  margin-bottom: 16px;
  font-size: 14px;
  font-weight: 500;
}

.state-box {
  background-color: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  padding: 32px 16px;
  text-align: center;
  color: #4b5563;
}

.alert-error {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  background-color: #fef2f2;
  border: 1px solid #fecaca;
  color: #b91c1c;
  padding: 12px 16px;
  border-radius: 8px;
  margin-bottom: 16px;
}

.btn-retry {
  background-color: #ffffff;
  color: #b91c1c;
  border: 1px solid #fca5a5;
  border-radius: 6px;
  padding: 6px 12px;
  font-family: inherit;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
}

.form-card {
  background-color: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  padding: 20px;
  max-width: 680px;
}

.form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
.form-group { margin-bottom: 16px; }
.form-group label { display: block; margin-bottom: 6px; font-size: 14px; font-weight: 600; color: #374151; }
.form-group input, .form-group select {
  width: 100%;
  padding: 9px 12px;
  font-size: 14px;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  background-color: #ffffff;
}
.field-error { margin: 6px 0 0; font-size: 13px; color: #dc2626; }
.form-actions { display: flex; justify-content: flex-end; gap: 10px; margin-top: 8px; }

.modal-backdrop {
  position: fixed;
  inset: 0;
  background-color: rgba(17, 24, 39, 0.45);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  z-index: 50;
}

.modal-card {
  background-color: #ffffff;
  border-radius: 8px;
  padding: 20px;
  max-width: 420px;
  width: 100%;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
}
.modal-title { margin: 0 0 8px; font-size: 18px; color: #111827; }
.modal-body { margin: 0 0 16px; font-size: 14px; color: #4b5563; line-height: 1.5; }
.modal-actions { display: flex; justify-content: flex-end; gap: 10px; }
```
Và thêm vào bên trong `@media (max-width: 767px) { ... }`:
```css
  .form-row { grid-template-columns: 1fr; gap: 0; }
```

### 4.5. Test Mục 4.2, Commit **`P2:`** & Nộp mã commit trước phút 90
1. Mở Chrome + `F12` (tab **Network**):
   - **Test lỗi API**: Vào Terminal 1 bấm `Ctrl + C`, chạy `npm run api:loi`. F5 web -> thấy chữ `"Lỗi máy chủ, vui lòng thử lại"` + nút `Thử lại`. Đổi Terminal 1 lại `npm run api`, bấm `Thử lại` -> tải được 10 sản phẩm.
   - **Test Thêm**: Bấm `Thêm sản phẩm` -> để trống bấm Lưu -> hiện lỗi đỏ từng ô, Network không có `POST`. Nhập SKU trùng `KEY-0001` -> hiện `SKU đã tồn tại` dưới ô SKU, dữ liệu giữ nguyên. Nhập SKU mới `KEY-9999`, bấm liên tiếp 2–3 lần -> Network chỉ có **1 POST**, về `/products`, thấy toast `"Đã thêm sản phẩm"`, dòng mới nằm trên cùng.
   - **Test Sửa**: Bấm `Sửa` -> sửa tên -> Lưu -> cập nhật đúng. Gõ `http://localhost:5173/products/99999/edit` -> hiện `"Không tìm thấy sản phẩm"`.
   - **Test Xoá**: Bấm `Xoá` -> bấm `Huỷ` -> không gọi API. Bấm `Xoá` -> bấm `Xoá` trong hộp -> gọi `DELETE`, sản phẩm biến mất, hiện toast `"Đã xoá sản phẩm"`.
2. Ở Terminal đứng tại **`...\officemart_admin>`**, chạy:
   ```bat
   npm run tu-kiem-tra
   npx vite build
   ```
3. Click mở **`bai_lam.md`** -> đánh `[x]` mục `4.2.1` đến `4.2.5`.
4. Qua Terminal đứng tại **`...\starter-kit>`**, chạy:
   ```bat
   git status
   git add .
   git commit -m "P2: muc 4.2"
   git push
   git log --oneline -1
   ```
5. **Copy mã commit 7 ký tự đầu** (vd `958c899`) -> **nộp lên Portal TRƯỚC PHÚT 90!** *(Ghi nhớ mã này để điền vào `bai_lam.md` ở bước cuối).*

---

## BƯỚC 5: PHA 2 – MỤC 4.3: TÌM KIẾM, LỌC, PHÂN TRANG, URL & PHẢN BIỆN AI (`P3:`)

> **Thời gian:** Phút 90 – 150 (được dùng AI, nhớ ghi nhật ký mục `4.3.5`). **Không sửa lại code 4.1 & 4.2** nếu không liên quan đến 4.3.

### 5.1. Đọc hiểu file hook AI bị lỗi (`4.3.4`)
1. Click mở **`officemart_admin/src/ai/useProductSearch_ai.js`** để đọc (**KHÔNG ĐƯỢC SỬA FILE NÀY**).
2. Nhìn lỗi trong file đó: `useEffect` gọi `api.get('/products', { params })` nhưng **không có `AbortController` và không có cờ `cancelled`** -> bị lỗi **race condition** (request gửi trước nhưng trả chậm 2,5s ghi đè kết quả request mới trả nhanh 0,1s; ngoài ra `finally` gọi `setLoading(false)` đè loading mới và dependency thiếu `params.limit`).

### 5.2. Tạo file mới: `src/hooks/useProductSearch.js` (`4.3.4c`)
1. Di chuột lên **`officemart_admin/src/hooks`** -> bấm icon **New File** -> gõ **`useProductSearch.js`** -> Enter.
2. Viết nội dung (dùng `AbortController` + `axios.isCancel` + `cancelled` + hàm `reload`):
   ```jsx
   import { useEffect, useState } from 'react';
   import axios from 'axios';
   import api from '../api/axiosClient.js';

   export default function useProductSearch(params) {
     const [data, setData] = useState([]);
     const [total, setTotal] = useState(0);
     const [loading, setLoading] = useState(true);
     const [error, setError] = useState('');
     const [reloadCount, setReloadCount] = useState(0);

     const q = params?.q ? params.q.trim() : '';
     const category = params?.category || '';
     const status = params?.status || '';
     const page = params?.page || 1;
     const limit = params?.limit || 10;

     useEffect(() => {
       const controller = new AbortController();
       let cancelled = false;

       async function load() {
         setLoading(true);
         setError('');

         try {
           const query = { page, limit };
           if (q) query.q = q;
           if (category) query.category = category;
           if (status) query.status = status;

           const res = await api.get('/products', {
             params: query,
             signal: controller.signal,
           });

           if (!cancelled) {
             setData(res.data?.data || []);
             setTotal(res.data?.total ?? 0);
           }
         } catch (err) {
           if (axios.isCancel(err) || err.code === 'ERR_CANCELED') {
             return;
           }
           if (!cancelled) {
             setError(err.response?.data?.message || err.message || 'Không thể tải danh sách sản phẩm');
           }
         } finally {
           if (!cancelled) {
             setLoading(false);
           }
         }
       }

       load();

       return () => {
         cancelled = true;
         controller.abort();
       };
     }, [q, category, status, page, limit, reloadCount]);

     const reload = () => {
       setReloadCount((c) => c + 1);
     };

     return { data, total, loading, error, reload };
   }
   ```

### 5.3. Nâng cấp `src/pages/ProductListPage.jsx` (`4.3.1`, `4.3.2`, `4.3.3`)
Click mở **`officemart_admin/src/pages/ProductListPage.jsx`**, cập nhật toàn bộ để tích hợp `useProductSearch`, `useSearchParams`, debounce `400ms`, filter và phân trang `"1 / 12"`:
```jsx
import { useEffect, useState } from 'react';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import api from '../api/axiosClient.js';
import ProductTable from '../components/ProductTable.jsx';
import useProductSearch from '../hooks/useProductSearch.js';

const PAGE_LIMIT = 10;

function parsePage(rawPage) {
  const num = Number(rawPage);
  if (!Number.isInteger(num) || num < 1) return 1;
  return num;
}

export default function ProductListPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();

  const q = (searchParams.get('q') || '').trim();
  const category = searchParams.get('category') || '';
  const status = searchParams.get('status') || '';
  const page = parsePage(searchParams.get('page'));

  const [searchInput, setSearchInput] = useState(q);
  const [categories, setCategories] = useState([]);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState('');
  const [toast, setToast] = useState('');

  useEffect(() => {
    if (location.state?.toast) {
      setToast(location.state.toast);
      navigate(location.pathname + location.search, { replace: true, state: null });
    }
  }, [location.state, location.pathname, location.search, navigate]);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(''), 3500);
    return () => clearTimeout(timer);
  }, [toast]);

  // Đồng bộ ô tìm kiếm khi URL đổi (F5 hoặc Back/Forward)
  useEffect(() => {
    setSearchInput(q);
  }, [q]);

  // Debounce 400 ms khi gõ ô tìm kiếm, đồng thời quay về trang 1
  useEffect(() => {
    const trimmed = searchInput.trim();
    if (trimmed === q) return;

    const timer = setTimeout(() => {
      const next = new URLSearchParams(searchParams);
      if (trimmed) next.set('q', trimmed);
      else next.delete('q');
      next.delete('page');
      setSearchParams(next);
    }, 400);

    return () => clearTimeout(timer);
  }, [searchInput, q, searchParams, setSearchParams]);

  useEffect(() => {
    let cancelled = false;
    api.get('/categories').then((res) => {
      if (!cancelled) setCategories(res.data || []);
    }).catch(() => {});
    return () => { cancelled = true; };
  }, []);

  const { data: products, total, loading, error, reload } = useProductSearch({
    q,
    category,
    status,
    page,
    limit: PAGE_LIMIT,
  });

  const totalPages = Math.max(1, Math.ceil(total / PAGE_LIMIT));

  // Xử lý biên số trang trên URL (page=-3, page=abc, page=999)
  useEffect(() => {
    const rawPage = searchParams.get('page');
    if (rawPage !== null && String(page) !== rawPage) {
      const next = new URLSearchParams(searchParams);
      if (page <= 1) next.delete('page');
      else next.set('page', String(page));
      setSearchParams(next, { replace: true });
      return;
    }

    if (!loading && !error && total > 0 && page > totalPages) {
      const next = new URLSearchParams(searchParams);
      if (totalPages <= 1) next.delete('page');
      else next.set('page', String(totalPages));
      setSearchParams(next, { replace: true });
    }
  }, [loading, error, total, page, totalPages, searchParams, setSearchParams]);

  const handleFilterChange = (key, value) => {
    const next = new URLSearchParams(searchParams);
    if (value) next.set(key, value);
    else next.delete(key);
    next.delete('page');
    setSearchParams(next);
  };

  const handlePageChange = (newPage) => {
    if (newPage < 1 || newPage > totalPages || newPage === page) return;
    const next = new URLSearchParams(searchParams);
    if (newPage <= 1) next.delete('page');
    else next.set('page', String(newPage));
    setSearchParams(next);
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget || deleting) return;
    setDeleting(true);
    setDeleteError('');
    try {
      await api.delete(`/products/${deleteTarget.id}`);
      const isLastItemOnPage = products.length === 1 && page > 1;
      setDeleteTarget(null);
      setToast('Đã xoá sản phẩm');
      if (isLastItemOnPage) handlePageChange(page - 1);
      else reload();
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

      {toast && <div className="toast" data-testid="toast" role="status">{toast}</div>}

      <div className="filter-bar">
        <input
          type="text"
          data-testid="search-input"
          className="filter-input"
          placeholder="Tìm theo tên hoặc SKU..."
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          aria-label="Tìm kiếm sản phẩm"
        />

        <select
          data-testid="category-filter"
          className="filter-select"
          value={category}
          onChange={(e) => handleFilterChange('category', e.target.value)}
          aria-label="Lọc theo danh mục"
        >
          <option value="">Tất cả</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>{cat.name}</option>
          ))}
        </select>

        <select
          data-testid="status-filter"
          className="filter-select"
          value={status}
          onChange={(e) => handleFilterChange('status', e.target.value)}
          aria-label="Lọc theo trạng thái"
        >
          <option value="">Tất cả</option>
          <option value="active">Đang bán</option>
          <option value="inactive">Ngừng bán</option>
        </select>
      </div>

      {loading && <div className="state-box" data-testid="loading">Đang tải danh sách sản phẩm...</div>}

      {!loading && error && (
        <div className="alert-error" data-testid="error-message" role="alert">
          <span>{error}</span>
          <button type="button" data-testid="retry-button" className="btn-retry" onClick={reload}>
            Thử lại
          </button>
        </div>
      )}

      {!loading && !error && products.length === 0 && (
        <div className="state-box" data-testid="empty-state">Không có sản phẩm nào.</div>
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
            <span className="pagination-total">Tổng {total} sản phẩm</span>
            <div className="pagination-controls">
              <button
                type="button"
                data-testid="page-prev"
                className="btn-page"
                disabled={page <= 1}
                onClick={() => handlePageChange(page - 1)}
              >
                Trước
              </button>
              <span data-testid="page-current" className="page-current">
                {page} / {totalPages}
              </span>
              <button
                type="button"
                data-testid="page-next"
                className="btn-page"
                disabled={page >= totalPages}
                onClick={() => handlePageChange(page + 1)}
              >
                Sau
              </button>
            </div>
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
                {deleting ? 'Đang xoá...' : 'Xoá'}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
```

### 5.4. Bổ sung CSS cho thanh tìm kiếm & phân trang vào `src/App.css`
Click mở **`officemart_admin/src/App.css`**, chèn vào phía trên `@media (max-width: 767px)`:
```css
.filter-bar { display: flex; flex-wrap: wrap; gap: 10px; margin-bottom: 16px; }
.filter-input {
  flex: 1 1 240px;
  padding: 8px 12px;
  font-size: 14px;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  background-color: #ffffff;
}
.filter-select {
  padding: 8px 12px;
  font-size: 14px;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  background-color: #ffffff;
  min-width: 160px;
}

.pagination {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 16px;
}
.pagination-total { font-size: 14px; color: #4b5563; }
.pagination-controls { display: flex; align-items: center; gap: 10px; }
.page-current { font-size: 14px; font-weight: 600; color: #111827; }
.btn-page {
  background-color: #ffffff;
  border: 1px solid #d1d5db;
  color: #374151;
  border-radius: 6px;
  padding: 6px 12px;
  font-family: inherit;
  font-size: 14px;
  cursor: pointer;
}
.btn-page:hover:not(:disabled) { background-color: #f9fafb; }
.btn-page:disabled { opacity: 0.5; cursor: not-allowed; }
```
Và thêm vào trong `@media (max-width: 767px) { ... }`:
```css
  .filter-select { flex: 1 1 140px; }
```

### 5.5. Test toàn bộ Pha 2 & Hoàn thiện `bai_lam.md` & Commit **`P3:`**
1. **Test race condition bằng `npm run api:cham`**:
   - Vào Terminal 1 bấm `Ctrl + C`, chạy `npm run api:cham`.
   - Mở tab **Network** (`F12`), gõ `"ban"` vào ô tìm kiếm rồi đổi nhanh sang `"chuot"` -> thấy request `"ban"` bị gạch chéo `(canceled)` và danh sách hiển thị đúng kết quả `"chuot"`.
   - Đổi Terminal 1 lại `npm run api`.
2. **Test tìm kiếm, lọc, phân trang, URL**:
   - Gõ liền `"ban"` -> tab Network chỉ có **1 request** sau 400 ms.
   - Đang ở trang 2 (`?page=2`), chọn danh mục/trạng thái -> tự quay về trang 1 (`1 / ...`).
   - Dán thẳng `http://localhost:5173/products?q=chuot&category=mouse&status=active&page=2` -> F5 và bấm Back/Forward trình duyệt đều hiển thị đúng.
   - Thử sửa URL thành `?page=-3` hoặc `?page=999` -> tự chỉnh về trang hợp lệ.
3. Chạy ở Terminal đứng tại **`...\officemart_admin>`**:
   ```bat
   npm run tu-kiem-tra
   npx vite build
   ```
4. Click mở **`bai_lam.md`**, hoàn thiện nốt:
   - Điền **`Mã commit P2 đã nộp trước phút 90`** (mã 7 ký tự lúc nãy).
   - Tick `[x]` mục `4.3.1`, `4.3.2`, `4.3.3`.
   - Điền **4.3.4 (a & b)**:
     - **a)**: Ghi 3 bước: chạy `npm run api:cham` -> gõ `"ban"` (trễ 2,5s) -> đổi ngay sang `"chuot"` (trễ 0,1s); Kết quả thấy: hiện `"chuot"` sau 0,1s nhưng đến giây 2,5 nhảy ngược lại kết quả `"ban"`; Kết quả đúng: phải giữ đúng kết quả `"chuot"`.
     - **b)**: Hook `src/ai/useProductSearch_ai.js` bị race condition vì không huỷ request cũ bằng `AbortController` và không có cờ kiểm tra trong cleanup của `useEffect`, nên request gửi trước trả về chậm hơn vẫn gọi `setData`/`setTotal` ghi đè kết quả mới.
   - Điền **4.3.5 Nhật ký dùng AI** (ít nhất 2 dòng: sửa `useProductSearch.js` và viết phần tìm kiếm/lọc/phân trang/URL ở `ProductListPage.jsx`, hoặc ghi `"Không sử dụng AI trong Pha 2"` nếu tự làm tay).
   - Điền **Ghi chú**: cách xử lý `q` khoảng trắng, `page=-3`, `page=999`.
5. Qua Terminal đứng tại **`...\starter-kit>`**, chốt bài nộp cuối:
   ```bat
   git status
   git add .
   git commit -m "P3: muc 4.3"
   git push
   ```
6. Mở link repository trên GitHub kiểm tra có đủ `bai_lam.md` + `officemart_admin` (không có `node_modules`), rồi **nộp Link repository lên Portal**!

---

## BẢNG NHẮC NHANH NẾU ĐỀ NGÀY MAI ĐỔI CHỦ ĐỀ

| Thứ thay đổi theo đề mới | Kiểm tra ở đâu trong đề |
|---|---|
| Tên đường dẫn & route | Mục 4.1 & 4.2 (vd `/books`, `/books/new`, `/books/:id/edit`) |
| Tên Component bắt buộc tách | Mục 4.1.2 & file `tu_kiem_tra/*.test.jsx` (vd `BookTable.jsx`, `BookRow.jsx`) |
| Toàn bộ tên `data-testid` | Bảng ở Mục 3.3 (bắt buộc giống từng chữ cái!) |
| Tên cột, định dạng tiền/ngày/trạng thái | Mục 4.1.2, 4.1.3 & `public/mockup/desktop.png` |
| API endpoints & tham số query | Bảng Mục 3.2 & `mock-api/server.js` |
| Luật validate từng ô form | Bảng Mục 4.2.2 (độ dài, regex, số dương/nguyên) |

---

*(Ghi chú riêng của bạn)*: `agy --dangerously-skip-permissions`
