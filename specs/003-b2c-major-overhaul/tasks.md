# Atomic Tasks Breakdown: Major B2C Overhaul (`003-b2c-major-overhaul`)

- [x] **T1 [Setup & Test-First]**: Di trú `index.html` 3D sang `universe.html`, tạo bộ tài liệu SDD tại `specs/003-b2c-major-overhaul/` và viết `tests/verify-overhaul.mjs` (chạy kiểm chứng trạng thái Red ban đầu).
- [x] **T2 [Foundation]**: Tạo `site-data.js` (`window.THBL_DATA`) chứa toàn bộ dữ liệu thương hiệu, hotline `02466874816`, email, công ty, 5 Shows (3 `on_sale` + 2 `coming_soon`), Merchandise, About Us và Domi.
- [x] **T3 [US1/US2/US3]**: Xây dựng `index.html` mới (Header 2 tầng, Hero Celestial Constellation Canvas, Switch + Domi đồng bộ chiều cao chữ "HÀ", `#dang-mo-ban`, `#ve-chung-toi`, `#lien-he` với mã bảo vệ 5 ký tự, Venom Portal) và cập nhật `salon.html` redirect.
- [x] **T4 [US2]**: Xây dựng trang riêng `merchandise.html` với Header/Footer đồng bộ và thẻ sản phẩm có ảnh chính, 2 ảnh chi tiết, chất liệu, size, giá, link Facebook.
- [x] **T5 [US4]**: Nâng cấp `universe.html` với `site-data.js`, nút `TRANG CHỦ`, `domiTraveler` tự động bay giữa 5 hành tinh, Profile Domi, Show Info và Gallery Hình ảnh/Video.
- [x] **T6 [Mobile]**: Cập nhật `mobile-preview.html` và `salon-mobile.html` hỗ trợ xem cả 3 trang trên khung điện thoại.
- [x] **T7 [Verify]**: Chạy `node tests/verify-overhaul.mjs` (100% pass) và kiểm thử trình duyệt thực tế bằng `playwright-cli` trên Desktop (`1440×900`) & Mobile (`390×844`) với 0 console error.
- [x] **T8 [Ticketing-1Zone]**: Gỡ bỏ modal đặt vé nội bộ trên frontend (`#ticketModal`) và dẫn toàn bộ nút mua/đặt vé (`index.html`, `universe.html`, `site-data.js`) sang nền tảng bán vé 1Zone (`https://1zone.vn/`).
