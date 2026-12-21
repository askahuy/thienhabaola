# Technical Implementation Plan: Option 2 — Salon Editorial (`salon.html`)

## 1. Technical Context
- **Stack**: Static HTML5 / CSS3 / Vanilla JS thuần (0 framework ngoài, tải tức thì, chạy mượt trên mọi máy yếu).
- **Typography**: Tối đa 2 font sát `musiquedesalon.vn`:
  - `Cormorant Garamond` (`400, 500, 600, italic 400` chỉ dùng cho mô tả ngắn trong thẻ) — tiêu đề lớn đứng thẳng `weight: 400`, nhẹ và sang.
  - `Inter` (`400, 500, 600, 700`) cho menu, thanh tìm kiếm, thông số, nút bấm (`lining-nums tabular-nums`).
- **Palette Tokens**:
  - `--bg: #0c0808` (đen nhà hát sâu), `--bg-wine: #1b0709` (ánh đỏ rượu rèm nhung), `--bg-footer: #141110`
  - `--surface: #130e0d`, `--ink: #f2ede6`, `--ink-muted: #9e978e`
  - `--gold: #c6a978` (vàng cổ điển tiết chế), `--crimson: #8f171b` (đỏ nhung nhà hát), `--medallion: #3a1012`
  - `--line: rgba(255, 255, 255, 0.09)` (đường kẻ mảnh nhẹ thay vì khung vàng dày)
- **Verification**: `impeccable detect --json salon.html` + `playwright-cli` (Desktop `1440×900`, Modal & Filter, Mobile `390×844` & `320×640`).

## 2. File Touchpoints
- `salon.html` (mới): Toàn bộ giao diện Option 2 + dữ liệu 6 gói chương trình & 3 sơ đồ DOME 360° + logic lọc, chuyển sơ đồ và Modal đặt show.
- `salon-mobile.html` (mới): Khung giả lập điện thoại cho `salon.html`.
- `index.html`, `mobile-preview.html`: **Không chạm vào** (giữ nguyên 100% Option 1).
