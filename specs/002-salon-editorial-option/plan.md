# Technical Implementation Plan: Option 2 — Salon Editorial (`salon.html`)

## 1. Technical Context
- **Stack**: Static HTML5 / CSS3 / Vanilla JS thuần (0 framework ngoài, tải tức thì, chạy mượt trên mọi máy yếu).
- **Typography**: Tối đa 2 font Google Fonts đứng thẳng, lịch sự:
  - `Noto Serif` (`500, 600`) cho tiêu đề Serif chính.
  - `Inter` (`400, 500, 600, 700`) cho nội dung, tiêu đề thẻ, nhãn, nút bấm và con số (`lining-nums tabular-nums`).
- **Palette Tokens**:
  - `--bg: #12100f` (nền chính đen than gỗ ấm)
  - `--surface: #1a1716` / `--surface-elevated: #221e1c`
  - `--ink: #f6f2eb` (chữ chính), `--ink-muted: #c2b9ad` (chữ phụ, tương phản > 7:1 trên `#1a1716`)
  - `--gold: #d9b67e` (viền nhấn, tiêu đề phụ), `--crimson: #9e1f24` (nút CTA chính, chữ trắng `#ffffff` đạt tương phản > 5.8:1)
  - `--line: rgba(217, 182, 126, 0.18)`
- **Verification**: `impeccable detect --json salon.html` + `playwright-cli` (Desktop `1440×900`, Modal & Filter, Mobile `390×844` & `320×640`).

## 2. File Touchpoints
- `salon.html` (mới): Toàn bộ giao diện Option 2 + dữ liệu 6 gói chương trình & 3 sơ đồ DOME 360° + logic lọc, chuyển sơ đồ và Modal đặt show.
- `salon-mobile.html` (mới): Khung giả lập điện thoại cho `salon.html`.
- `index.html`, `mobile-preview.html`: **Không chạm vào** (giữ nguyên 100% Option 1).
