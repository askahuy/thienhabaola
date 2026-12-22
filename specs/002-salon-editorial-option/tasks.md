# Atomic Tasks Breakdown: Option 2 — Salon Editorial (`salon.html`)

- [x] **T1 [Setup]**: Tạo bộ tài liệu SDD tại `specs/002-salon-editorial-option/` (`spec.md`, `plan.md`, `tasks.md`).
- [x] **T2 [Foundation]**: Xây dựng hệ thống CSS tokens (màu nhà hát `#12100f` / `#1a1716` / `#d9b67e` / `#9e1f24`, 2 font `Cormorant Garamond` + `Be Vietnam Pro`, `:focus-visible`, `::selection`, custom scrollbar, responsive breakpoints) trong `salon.html`.
- [x] **T3 [US1]**: Xây dựng Header 2 tầng, Hero Banner sân khấu DOME 360° (`assets/dome-led-wide.webp`) với 3 cột thông số, thanh Tìm kiếm & Bộ lọc quy mô, và lưới 6 thẻ chương trình 2 cột kiểu `/vo-dien` (6 ảnh thật riêng biệt).
- [x] **T4 [US2]**: Xây dựng khu vực Sơ đồ 3 cấu hình DOME 360° (`#so-do-vom`) + Quy trình 5 bước (`#quy-trinh`) + Modal Chi tiết gói show, chuyển đổi sơ đồ ghế ngồi và Form đăng ký tư vấn có validation & `mailto:` soạn sẵn.
- [x] **T5 [US3]**: Xây dựng Footer 4 cột, tối ưu Mobile (`<= 860px`, chạm `>= 44px`, menu di động) và tạo trang giả lập `salon-mobile.html`.
- [x] **T6 [Verify]**: Chạy `impeccable detect --json salon.html`, kiểm thử Desktop & Mobile bằng `playwright-cli`, sửa sạch mọi lỗi (nếu có), đánh dấu `[x]` và push lên `origin main`.
- [x] **T7 [US4]**: Thêm hỗ trợ `?portal=1` trong `index.html` (bỏ preloader khi nhúng cổng, chừa chỗ góc phải `.hud-top`, phát sự kiện `THIENHA_3D_READY`).
- [x] **T8 [US4]**: Thêm công tắc gạt minimalist icon văn bản / thiên hà phát sáng nhẹ ở góc trên phải `salon.html` và động cơ Canvas 2D vẽ sóng Venom loang từ tọa độ công tắc sang thế giới 3D & ngược lại.
- [x] **T9 [Verify-Portal]**: Kiểm thử trực quan trên trình duyệt (Desktop & Mobile) hiệu ứng chuyển qua lại Salon ↔ 3D và kiểm tra 0 lỗi console.
