# Feature Specification: Option 2 — Giao Diện Nhà Hát Thính Phòng "Thiên Hà Bao La" (Salon Editorial)

**Feature Branch**: `002-salon-editorial-option`  
**Created**: 2026-12-21  
**Status**: Approved for Execution  

---

## 1. User Stories & Priorities

### User Story 1 - Duyệt Danh Mục 6 Gói Đêm Nhạc Doanh Nghiệp & Lọc Quy Mô (Priority: P1 - MVP)
Sếp và khách hàng doanh nghiệp truy cập trang Option 2 (`salon.html`) để xem hồ sơ năng lực và các gói Private Music Show (Buy-Out Show) theo phong cách nhà hát thính phòng lịch sự, điềm đạm (lấy cảm hứng từ `musiquedesalon.vn` & `ticket.musiquedesalon.vn/vo-dien`), có thể tìm kiếm theo từ khóa hoặc lọc nhanh theo quy mô khách (`848`, `1.200`, `1.700`, `Hạ tầng`).

**Acceptance Scenarios**:
1. **Given** người dùng mở `salon.html` trên Desktop (`1440×900`), **When** trang tải xong, **Then** hiển thị Header 2 tầng (Utility bar + Sticky nav), Banner sân khấu DOME 360° với 3 cột thông số, thanh tìm kiếm/lọc và lưới 6 thẻ chương trình dạng 2 cột ngang (ảnh Poster bên trái, thông tin & nút `[ Chi tiết & Sơ đồ ]` / `[ Đặt lịch tư vấn ]` bên phải).
2. **Given** người dùng nhập từ khóa (vd `"Year End Party"`) hoặc chọn chip lọc (`848 Khách • Seated`), **When** danh sách lọc lại, **Then** chỉ hiển thị các thẻ khớp điều kiện và cập nhật bộ đếm kết quả; nếu không có kết quả, hiển thị Empty State lịch sự kèm nút đặt lại bộ lọc.

---

### User Story 2 - Xem Chi Tiết, Chuyển Đổi 3 Sơ Đồ DOME 360° & Đặt Lịch Tư Vấn (Priority: P1)
Khi bấm `[ Chi tiết & Sơ đồ ]` hoặc `[ Đặt lịch tư vấn ]` trên bất kỳ gói show nào (hoặc trên phần Sơ đồ Vòm 360° / Header), một Modal 2 cột mở ra cho phép xem đặc quyền gói, chuyển đổi trực quan 3 sơ đồ chỗ ngồi (`848 Seated`, `1.200 Hybrid`, `1.700 Standing`), và điền Form đăng ký tư vấn.

**Acceptance Scenarios**:
1. **Given** Modal đang mở, **When** người dùng chọn một trong 3 cấu hình ghế (`848 Seated`, `1.200 Hybrid`, `1.700 Standing`), **Then** ảnh sơ đồ ghế, mô tả dòng nhạc phù hợp và trường `Cấu hình dự kiến` trong Form đồng bộ tức thì.
2. **Given** người dùng gửi Form đăng ký với thông tin hợp lệ (Doanh nghiệp, Họ tên, SĐT, Email), **When** bấm gửi, **Then** hiển thị xác nhận lịch sự kèm nút mở Email soạn sẵn tới `ptkd.thienhabaola@gmail.com` và nút gọi trực tiếp `0902.088.246`. Nếu thiếu trường bắt buộc hoặc sai định dạng, hiển thị thông báo lỗi ngay dưới trường tương ứng.

---

### User Story 3 - Trải Nghiệm Responsive Chuẩn Mực Trên Điện Thoại (Priority: P2)
Người dùng mở `salon.html` trên điện thoại (`390×844` / `320px`) hoặc xem qua `salon-mobile.html` đều đọc chữ rõ ràng, không tràn ngang, các nút bấm đạt kích thước chạm tối thiểu `44px`.

---

### User Story 4 - Công Tắc Minimalist Chuyển Sang Vũ Trụ 3D Bằng Hiệu Ứng Venom Loang Từ Góc Trên Phải (Priority: P2)
Ở góc trên cùng bên phải của `salon.html`, có một công tắc gạt tối giản (`role="switch"`). Khi gạt công tắc sang trạng thái 3D, một dải năng lượng hữu cơ kiểu **Venom** loang dần từ đúng vị trí công tắc phủ qua toàn màn hình và vén mở ra không gian 3D tương tác (`index.html?portal=1`). Khi gạt ngược lại, sóng Venom cuộn về trả lại giao diện Nhà hát lịch sự và giải phóng hoàn toàn bộ nhớ WebGL.

**Acceptance Scenarios**:
1. **Given** người dùng đang ở giao diện Nhà hát (`salon.html`), **When** nhìn vào công tắc ở góc trên phải, **Then** nút trượt nằm bên trái, phần trống bên phải hiển thị icon văn bản nét mảnh phát sáng nhẹ.
2. **Given** người dùng bấm gạt công tắc sang chế độ 3D, **When** hiệu ứng chạy, **Then** nút trượt chuyển sang phải, phần trống bên trái hiển thị icon thiên hà neon phát sáng nhẹ; sóng Venom loang từ góc trên phải phủ màn hình và vén mở ra Vũ trụ 3D (`index.html?portal=1`), đồng thời giữ công tắc nổi gọn ở góc trên phải để gạt quay lại bất cứ lúc nào.
3. **Given** người dùng đang ở giao diện 3D và gạt công tắc ngược về chế độ Văn bản, **When** sóng Venom quét xong, **Then** giao diện Nhà hát hiện lại mượt mà và `iframe` WebGL được dọn về `about:blank` để không tốn GPU/RAM trên máy yếu.

---

## 2. Functional Requirements

- **FR-006 (Minimalist Neon Portal Switch & Venom Ripple)**:
  - Công tắc pill tối giản (`#portalToggle`, `60×28px`, vùng chạm mở rộng `>= 44px` qua pseudo-element) đặt ở góc trên phải `.utility-right`; icon SVG văn bản (trạng thái Nhà hát) và icon SVG thiên hà (trạng thái 3D) hiển thị ở phần rãnh trống bên cạnh nút trượt với ánh sáng neon nhẹ.
  - Chỉ khởi tạo `index.html?portal=1` trong `#universeFrame` khi người dùng gạt công tắc (Lazy Load), đảm bảo `salon.html` luôn đạt 0% tải WebGL khi mới mở.
  - Khi `index.html` nhận `?portal=1`: tự động ẩn `#preloader`, chừa khoảng trống bên phải `.hud-top` cho công tắc và gửi `postMessage('THIENHA_3D_READY', '*')` sau frame WebGL đầu tiên.

- **FR-001 (Velvet Theater Noir Palette & 2-Font Typography)**: Nền đen nhà hát sâu (`#0c0808`) kết hợp dải sáng đỏ rượu trầm (`#24080a` / `#1b0709`), đường kẻ mảnh nhẹ (`rgba(255,255,255,0.09)`), điểm nhấn vàng cổ điển tiết chế (`#c6a978`) và nút đỏ nhung (`#8f171b`). Tối đa 2 font sát `musiquedesalon.vn`: `Cormorant Garamond` regular `400` đứng thẳng (tiêu đề lớn & tên gói) và `Inter` (menu, thông số, nút bấm & nội dung). Không dùng 3D/WebGL, không dùng tím neon.
- **FR-002 (Independent Files)**: Tạo mới `salon.html` và `salon-mobile.html`, tuyệt đối không sửa đổi `index.html` và `mobile-preview.html` (Option 1).
- **FR-003 (6 Show Cards)**: Sử dụng 6 ảnh thật riêng biệt từ `assets/` cho 6 thẻ chương trình, bố cục 2 cột poster + thông tin trên Desktop, 1 cột trên Mobile.
- **FR-004 (Interactive Seatmap & 5-Step Process)**: Khu vực `#so-do-vom` cho phép chuyển đổi 3 sơ đồ mặt bằng (`layout-seated.webp`, `layout-hybrid.webp`, `layout-standing.webp`) + mặt cắt `dome-blueprint.webp`; khu vực `#quy-trinh` trình bày 5 bước triển khai trọn gói.
- **FR-005 (Modal & Form Validation)**: Hỗ trợ đóng bằng nút `×`, phím `Escape`, hoặc click backdrop; kiểm tra tên doanh nghiệp, người liên hệ, số điện thoại, email trước khi xác nhận.

---

## 3. Quyết định đã chốt với người dùng (Clarify)
- **A1 (Tông màu)**: Nền tối trầm ấm toàn trang kiểu Nhà hát thính phòng (Đen than ấm & Vàng đồng, cuộn dọc truyền thống không 3D).
- **A2 (Cấu trúc)**: Tập trung gọn như `/vo-dien` (Banner chính + Bộ lọc + Danh sách thẻ 2 cột + Sơ đồ & Quy trình + Footer).
- **A3 (Tương tác)**: Mở Modal chi tiết gói show + Sơ đồ chỗ ngồi DOME 360° (`848 / 1.200 / 1.700`) + Form đăng ký tư vấn ngay trên trang.
- **A4 (Độc lập)**: 2 đường link độc lập hoàn toàn (`index.html` và `salon.html`), không gắn link chéo lẫn nhau.
