# BÀI LÀM – ĐÁNH GIÁ NĂNG LỰC FRONTEND (K24)

- **Mã đề:** 03
- **Họ tên:** Phan Thuận Thành
- **Lớp:** K24-CNTT
- **Link repository:** https://github.com/Phanthuanthanh/K24-Lop02_Frontend_DanhGiaNangLuc
- **Hệ điều hành (Windows/macOS):** Windows
- **Mã commit P2 đã nộp trước phút 90 (gõ `git log --oneline -1`):** (Cập nhật sau khi chạy `git commit -m "P2: ..."` và `git log --oneline -1`)
- **Phiên bản Node.js (gõ `node -v`):** v22.19.0

## 4.1. Giao diện danh sách sản phẩm

> Pha 1 – mức AI-0 (không dùng AI).

> Chấm trực tiếp trên mã nguồn thư mục techzone_admin. Đánh dấu `[x]` vào các mục đã làm để tự kiểm tra.

- [x] 4.1.1. Bố cục trang
- [x] 4.1.2. Bảng sản phẩm
- [x] 4.1.3. Định dạng dữ liệu
- [x] 4.1.4. Hiển thị trên điện thoại

## 4.2. Thêm, sửa, xoá sản phẩm qua API

> Pha 1 – mức AI-0 (không dùng AI).

> Chấm trực tiếp trên mã nguồn thư mục techzone_admin.

- [x] 4.2.1. Tải danh sách
- [x] 4.2.2. Form thêm sản phẩm
- [x] 4.2.3. Gửi form
- [x] 4.2.4. Sửa sản phẩm
- [x] 4.2.5. Xoá sản phẩm

## 4.3. Tìm kiếm, lọc và phân trang

> Pha 2 – mức AI-2 (được dùng AI, ghi nhật ký ở Mục 4.3.5).

> Mục 4.3.1 đến 4.3.3 và ý c của Mục 4.3.4 chấm trực tiếp trên mã nguồn.

- [x] 4.3.1. Tìm kiếm và lọc
- [x] 4.3.2. Phân trang
- [x] 4.3.3. Đồng bộ URL

### 4.3.4. Phản biện mã do AI sinh

#### a) Thao tác làm danh sách hiển thị sai

Các bước thao tác:

```text
1. Chạy API ở chế độ chậm (npm run api:cham — request có q bắt đầu bằng "dien" bị trễ 2,5 giây, các request khác trễ 0,1 giây) và mở trang /products sử dụng hook src/ai/useProductSearch_ai.js.
2. Gõ "dien" vào ô tìm kiếm để ứng dụng gửi request 1 (GET /api/products?q=dien).
3. Trong lúc request 1 chưa trả về (trước 2,5 giây), gõ tiếp hoặc đổi từ khoá sang "laptop" (hoặc chọn một danh mục ở ô lọc) để gửi request 2 (GET /api/products?q=laptop).
```

Kết quả hiển thị:

```text
Khoảng 0,1 giây sau, request 2 trả về trước nên danh sách hiển thị đúng các sản phẩm khớp "laptop". Tuy nhiên khoảng 2,4 giây sau, request 1 ("dien") mới phản hồi và ghi đè lên state data/total, làm bảng hiển thị nhầm kết quả của "dien" dù ô tìm kiếm đang là "laptop".
```

Kết quả đúng:

```text
Danh sách hiển thị trên trang phải luôn khớp với từ khoá và bộ lọc mới nhất ("laptop"); request cũ ("dien") phải bị huỷ bằng AbortController hoặc không được phép cập nhật state đè lên kết quả mới.
```

#### b) Vì sao hook hiển thị sai

Hook `useProductSearch` trong `src/ai/useProductSearch_ai.js` gọi `api.get('/products', { params })` trong `useEffect` nhưng không dùng `AbortController` để huỷ request cũ và không kiểm tra request còn hiệu lực trước khi gọi `setData`/`setTotal`. Khi xảy ra bất đồng bộ mạng (race condition), request gửi trước nhưng trả về sau vẫn ghi đè dữ liệu của request mới nhất.

#### c) Hook đã sửa

> Chấm trực tiếp trên file src/hooks/useProductSearch.js và trang danh sách.

### 4.3.5. Nhật ký dùng AI (giữ – sửa – loại bỏ)

> Ghi ít nhất 2 lần dùng AI có ảnh hưởng đến mã nộp. Không dùng AI trong Pha 2 thì xoá bảng và ghi "Không sử dụng AI trong Pha 2".

| Lần | Câu lệnh chính gửi cho AI | Đoạn mã hoặc ý AI đưa ra (file) | Quyết định (giữ/sửa/loại bỏ) | Lý do | Bằng chứng kiểm chứng (chạy thử gì, kết quả) |
|---|---|---|---|---|---|
| 1 | Triển khai custom hook `useProductSearch` dùng `AbortController` và hook `useDebounce` 300ms cho trang danh sách sản phẩm | Tạo `src/hooks/useDebounce.js` và `src/hooks/useProductSearch.js` | Sửa | Giữ cơ chế `AbortController` và `delay = 300`, bổ sung kiểm tra cờ `active` trong `finally` và bỏ qua lỗi `ERR_CANCELED`/`CanceledError`/`AbortError` để tránh tắt `loading` sớm hoặc hiện lỗi khi huỷ request cũ | Chạy test Vitest mô phỏng gõ `"d" -> "di" -> "die" -> "dien"` (chỉ gọi 1 request sau 300ms) và chuyển bộ lọc khi request `"dien"` đang chờ (`signals[0].aborted === true`, danh sách giữ kết quả mới) |
| 2 | Đồng bộ tìm kiếm, lọc danh mục/trạng thái, phân trang 12 sản phẩm/trang lên URL bằng `useSearchParams` và hỗ trợ Back/Forward | Cập nhật `src/pages/ProductListPage.jsx` và `src/App.css` | Sửa | Khi bấm Back/Forward trình duyệt, giá trị `debouncedSearch` cũ có thể giữ lại 300ms nên cần đồng bộ `searchInput` theo `urlQ` qua `syncedUrlQ` và chỉ cập nhật URL khi `debouncedSearch === searchInput`; đồng thời chuẩn hoá các trường hợp `page` biên | Chạy test Vitest kiểm tra mở thẳng `/products?q=laptop&category=laptop&status=active&page=2`, đổi filter, bấm Back (`navigate(-1)`), và test `page=-3`, `page=999`: tất cả đều hiển thị đúng `page-current`, ô tìm kiếm và bộ lọc |

## Ghi chú (không tính điểm)

- **Từ khoá chỉ có khoảng trắng:** Giá trị từ ô `search-input` được `.trim()` trước khi đồng bộ lên query `q`; nếu `debouncedSearch.trim()` trùng với `urlQ` hiện tại (ví dụ nhập toàn khoảng trắng khi `q` đang rỗng) thì không cập nhật URL và không gọi lại API.
- **Tham số `page` âm hoặc không phải số nguyên (`page=-3`, `page=abc`):** Hàm `parsePage` ép về trang `1` và `useEffect` chuẩn hoá lại URL bằng `replace: true`.
- **Tham số `page` vượt quá tổng số trang (`page=999`):** Khi `total > 0` và `page > totalPages` (`Math.max(1, Math.ceil(total / 12))`), `useEffect` tự đưa `page` về `totalPages` bằng `replace: true`.
