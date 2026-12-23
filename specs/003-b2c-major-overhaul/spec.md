# Feature Specification: Major B2C Overhaul — "Thiên Hà Bao La" (`003-b2c-major-overhaul`)

**Feature Branch**: `003-b2c-major-overhaul`  
**Created**: 2026-12-23  
**Status**: Approved for Execution  

---

## 1. User Stories & Priorities

### User Story 1 - Trang chủ 2D với Header 2 tầng, Hero Mạng Sao Tương Tác & Cặp Switch + Domi đồng bộ chiều cao (Priority: P1 - MVP)
Khách truy cập địa chỉ gốc (`index.html`) sẽ thấy trang chủ thương hiệu B2C với nền tối sang trọng. Header 2 tầng hiển thị hotline mới `02466874816` + icon MXH (Facebook, Instagram, YouTube), slogan, nút `ĐẶT VÉ`, và menu `ĐANG MỞ BÁN | MERCHANDISE | Logo | VỀ CHÚNG TÔI | LIÊN HỆ`. Trên Hero Banner là mạng chòm sao tương tác di chuột + tự phát sáng, tiêu đề `THIÊN HÀ BAO LA`, phụ đề `KHÔNG GIAN BIỂU DIỄN 360°`, cùng cặp **Switch chuyển chế độ + Nhân vật Domi** đứng cạnh nhau với chiều cao bằng nhau và bằng chiều cao chữ `HÀ` trong tiêu đề, kèm lời mời `CHẠM VÀO TÔI` và lời thoại xoay vòng.

**Acceptance Scenarios**:
1. **Given** người dùng mở `index.html` trên Desktop (`1440×900`) hoặc Mobile (`390×844`), **When** trang tải xong, **Then** `#heroWordHa`, `#portalToggle`, và `#heroDomiBtn` có chiều cao bằng nhau (sai số `<= 2px`), mạng sao `#celestialMeshCanvas` tự nhấp nháy và phản hồi khi di chuột.
2. **Given** người dùng bấm vào `#portalToggle`, `#heroDomiBtn`, hoặc pill `CHẠM VÀO TÔI`, **When** sự kiện kích hoạt, **Then** hiệu ứng Venom Portal loang ra từ tâm cụm Switch + Domi và mở ra `universe.html?portal=1`.

---

### User Story 2 - Mục Đang Mở Bán & Trang Merchandise Riêng Biệt (Priority: P1)
Khách hàng xem danh sách các Show đang mở bán ngay trên mục `#dang-mo-ban` (đồng bộ từ `site-data.js` với các hành tinh 3D), bấm `ĐẶT VÉ NGAY ↗` để chuyển thẳng sang nền tảng bán vé **1Zone (`https://1zone.vn/`)** (không bán vé/giữ vé nội bộ trên frontend) hoặc bấm `KHÁM PHÁ 3D →`. Khi bấm `MERCHANDISE` trên thanh điều hướng, trình duyệt chuyển sang trang riêng `merchandise.html` hiển thị lưới thẻ sản phẩm (ảnh chính, 2 ảnh zoom chi tiết, chất liệu, kích thước, giá bán) và dẫn sang bài đăng bán hàng Facebook khi bấm vào sản phẩm.

**Acceptance Scenarios**:
1. **Given** người dùng ở `index.html`, **When** cuộn tới `#dang-mo-ban` hoặc bấm `ĐẶT VÉ`, **Then** hiển thị 3 Show đang mở bán (`on_sale`) với Poster, Tên show, Nghệ sĩ, Thời gian, giá tham khảo, nút Đặt vé và nút Khám phá 3D.
2. **Given** người dùng bấm `MERCHANDISE` trên menu, **When** `merchandise.html` tải xong, **Then** hiển thị Header/Footer đồng bộ và các thẻ Merchandise với ảnh chính, 2 ô chi tiết, chất liệu, kích thước, giá, cùng liên kết Facebook mở tab mới (`target="_blank"`).

---

### User Story 3 - Về Chúng Tôi & Liên Hệ + Footer Mạng Xã Hội (Priority: P1)
Người dùng xem phần giới thiệu thương hiệu `Về chúng tôi` (Logo, mô tả, 4 điểm khác biệt nổi bật, thông điệp, và lưới 2×2 số liệu thực tế) và gửi yêu cầu qua Form `Liên hệ` (Họ & tên, Email, SĐT, Nội dung, Mã bảo vệ 5 ký tự tự sinh) kèm thông tin Công ty TNHH Giải Trí Số Thiên Hà Bao La và dải icon MXH ở đáy trang.

**Acceptance Scenarios**:
1. **Given** người dùng nhập sai hoặc thiếu trường / sai mã bảo vệ 5 ký tự, **When** bấm `GỬI`, **Then** hiển thị thông báo lỗi cụ thể dưới trường không hợp lệ.
2. **Given** người dùng nhập đầy đủ thông tin hợp lệ và đúng mã bảo vệ, **When** bấm `GỬI`, **Then** hiển thị xác nhận đã ghi nhận, nút `mailto:ptkd.thienhabaola@gmail.com` soạn sẵn và tự động tạo mã bảo vệ mới.

---

### User Story 4 - Vũ Trụ Show 3D (`universe.html`): 5 Hành Tinh Show, Domi Tự Bay & Gallery Ảnh/Video (Priority: P1)
Trong không gian 3D (`universe.html`), 5 hành tinh đại diện cho 5 Show (hiện 3 Show mở bán + 2 hành tinh sắp công bố), Domi tự động bay lượn qua lại giữa các hành tinh. Góc trên phải có nút `TRANG CHỦ` để quay về `index.html`, góc dưới trái màn toàn cảnh hiển thị Profile `Giới thiệu về Domi`, và khi bay vào 1 hành tinh sẽ hiển thị `Tên show`, `Nghệ sĩ`, `Thời gian` cùng khu vực `Hình ảnh, video` của Show đó.

**Acceptance Scenarios**:
1. **Given** người dùng đang ở màn Toàn cảnh 3D, **When** quan sát trong 1–2 giây, **Then** `domiTraveler` tự động bay lượn theo quỹ đạo giữa các hành tinh.
2. **Given** người dùng bấm vào 1 hành tinh Show, **When** camera bay vào trong, **Then** góc dưới trái hiển thị `Tên show`, `Nghệ sĩ`, `Thời gian`, và bảng bên phải hiển thị trình phát Video/Trailer + bộ Hình ảnh cùng nút `ĐẶT VÉ SHOW NÀY` dẫn sang `https://1zone.vn/`.
3. **Given** người dùng bấm nút `TRANG CHỦ` (`#homeReturnBtn`), **When** đang nhúng trong Portal hoặc mở độc lập, **Then** quay về `index.html` mượt mà (đóng Venom Portal và giải phóng iframe WebGL).

---

## 2. Functional Requirements
- **FR-001 (Single Source of Truth `site-data.js`)**: Toàn bộ thông tin thương hiệu, hotline `02466874816`, email `ptkd.thienhabaola@gmail.com`, đơn vị tổ chức `CÔNG TY TNHH GIẢI TRÍ SỐ THIÊN HÀ BAO LA`, link bán vé `ticketPlatformUrl: 'https://1zone.vn/'`, 5 Show, Merchandise, About Us và Domi Bio/Quotes được tập trung tại `window.THBL_DATA`. Không có modal giữ vé/bán vé nội bộ trên frontend.
- **FR-002 (2-Tier Header & Legacy Cleanup)**: Xóa toàn bộ thông tin B2B cũ (`0902.088.246`, `Ms. Cung Cẩm Tú`, `Chương trình thiết kế riêng`, `Sơ đồ chỗ ngồi DOME`).
- **FR-003 (Celestial Constellation Hero Canvas)**: Hiệu ứng mạng sao tương tác di chuột và tự phát sáng mang bản sắc Thiên Hà Bao La (không sao chép giao diện trắng IT của HyperTek), tự tạm dừng khi cuộn khuất hoặc mở 3D.
- **FR-004 (Height-Matched Switch & Domi)**: `.hero-portal-duo` đặt `#portalToggle` và `#heroDomiBtn` cạnh nhau dưới tiêu đề với chiều cao đồng bộ bằng chiều cao `#heroWordHa`.
- **FR-005 (Dedicated `merchandise.html`)**: Trang tổng quan Merchandise độc lập dùng chung Header/Footer và dữ liệu từ `site-data.js`.
- **FR-006 (About Us & Contact Security Code)**: Mục `#ve-chung-toi` 2 cột + lưới 2×2; mục `#lien-he` có mã bảo vệ 5 ký tự tự sinh + nút làm mới.
- **FR-007 (3D Show Universe & Autonomous Domi)**: `universe.html` giữ 5 hành tinh 3D (3 `on_sale`, 2 `coming_soon`), Domi bay Bézier giữa các hành tinh, nút `TRANG CHỦ`, Profile Domi, Show Info và Media Gallery (Video/Trailer + Ảnh).
- **FR-008 (Responsive Mobile)**: Không tràn ngang (`scrollWidth <= innerWidth`) trên `390×844` ở cả 3 trang (`index.html`, `merchandise.html`, `universe.html`), cập nhật `mobile-preview.html` và `salon-mobile.html`.

---

## 3. Quyết định đã chốt với người dùng (Clarify A1–A7)
- **A1**: Switch và Domi đứng cùng nhau ở dưới, chiều cao của Domi và Switch bằng nhau và bằng chiều cao chữ `THIÊN HÀ BAO LA` (cụ thể là chữ `"HÀ"`).
- **A2**: Trang chủ 2D là trang mặc định (`Đang mở bán`, `Về chúng tôi`, `Liên hệ` cuộn trên 1 trang), riêng `MERCHANDISE` mở sang 1 trang riêng (`merchandise.html`).
- **A3**: Mục `Đang mở bán` hiển thị thẻ Show đồng bộ dữ liệu với hành tinh 3D.
- **A4**: Giữ bố cục từ ảnh mẫu, đồng bộ 100% theo tông màu Tối Sang Trọng / Thiên Hà.
- **A5**: Form Liên hệ giữ đủ các ô kèm Mã bảo vệ 5 ký tự tự sinh và gửi về `ptkd.thienhabaola@gmail.com`.
- **A6**: Trước mắt có 3 Show mở bán thật, vẫn giữ 5 hành tinh 3D (2 hành tinh còn lại ở trạng thái sắp công bố).
- **A7**: Lên khung giao diện & tính năng với dữ liệu mẫu chuẩn gom gọn vào `site-data.js` để dễ thay thế sau.
