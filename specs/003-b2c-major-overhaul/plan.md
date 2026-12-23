# Technical Plan: Major B2C Overhaul (`003-b2c-major-overhaul`)

## 1. Technical Context
- **Stack**: Static HTML5 / CSS3 / Vanilla JS + Three.js r128 (giữ nguyên tương thích `file://` và HTTP tĩnh, không cần build tool).
- **Typography**: `Cormorant Garamond` (tiêu đề lớn & tên show/mục) + `Inter` (menu, body, nút bấm, số liệu tabular) trên `index.html` & `merchandise.html`; `Be Vietnam Pro` + `JetBrains Mono` trên `universe.html`.
- **Palette Tokens**:
  - `--bg: #0a0708`, `--surface: #130e10`, `--bg-footer: #141110`
  - `--ink: #f4f1ea`, `--ink-muted: #9e978e`
  - `--gold: #c6a978`, `--accent: #e8c99b`, `--crimson: #8f171b`, `--crimson-hover: #aa1d22`

## 2. File Touchpoints
- `site-data.js` (mới): Nguồn dữ liệu tập trung `window.THBL_DATA`.
- `index.html` (viết lại thành Trang chủ 2D chính): Header 2 tầng, Hero Celestial Constellation + `.hero-portal-duo` (Switch + Domi), `#dang-mo-ban`, `#ve-chung-toi`, `#lien-he`, Quick Ticket Modal, Venom Portal overlay.
- `merchandise.html` (mới): Trang tổng quan Merchandise riêng biệt, dùng chung Header/Footer và dữ liệu `THBL_DATA.merchandise`.
- `universe.html` (di trú & nâng cấp từ `index.html` 3D cũ): 5 hành tinh Show, Domi tự động bay `domiTraveler`, nút `TRANG CHỦ`, Profile Domi, Show Info & Gallery Video/Ảnh.
- `salon.html` (cập nhật): Redirect nhẹ sang `./index.html`.
- `mobile-preview.html` & `salon-mobile.html` (cập nhật): Chọn kích thước máy + chuyển nhanh giữa `index.html`, `merchandise.html`, `universe.html`.
- `tests/verify-overhaul.mjs` (mới): Script kiểm thử tự động Node.js cho cấu trúc, dữ liệu và loại bỏ chuỗi B2B cũ.
