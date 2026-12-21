# HTTTDN Study Hub — Web Ôn Thi Hệ Thống Thông Tin Doanh Nghiệp

Ứng dụng web ôn thi chuyên sâu cho môn **Hệ Thống Thông Tin Doanh Nghiệp (Chương 1 – Chương 6)**, tách biệt rõ hai phân khu **Học Lý Thuyết** và **Ôn Tập & Luyện Thi**.

## Tính năng chính

### 1. Phân khu Học Lý Thuyết
- **Đề cương Chương 1 – Chương 6** trực quan (biểu đồ rủi ro dự án, kim tự tháp 4 cấp TPS–ESS, ma trận lọc 4 chức năng × 3 cấp, timeline MRP → ERP II, ma trận tương tác 9 loại hình TMĐT B/C/G, bảng ký hiệu DFD SVG & luật vàng, case study Công ty XYZ & 11 hồ sơ dữ liệu).
- **Cheat-Sheet 1 trang**: Tổng hợp công thức DSS, luật cấm DFD, con số trọng tâm (hỗ trợ in / xuất PDF).
- **4 Bài giải mẫu chuẩn trình bày thi 6 bước & DFD 3 mức** (tương tác làm nổi bật bảo toàn luồng trên SVG + mẫu DFD Quản lý Thư viện).
- Đánh dấu tiến độ từng mục (lưu `localStorage`), tìm kiếm nhanh `Ctrl + K`, hỗ trợ **Dark / Light Mode**.

### 2. Phân khu Ôn Tập & Luyện Thi
- **Flashcards (47 thẻ)**: Lọc theo chương, lọc thẻ chưa thuộc, trộn thẻ, lật bằng phím `Space`.
- **Luyện Tự Luận Lý Thuyết (25 câu trọng tâm Ch.1–6)**: Tự gõ câu trả lời (hoặc viết giấy), hệ thống tự quét từ khóa trọng tâm, hiện đáp án gạch đầu dòng chuẩn chấm thi & checklist tự chấm ý, lưu Sổ câu cần ôn lại.
- **Phòng luyện tính toán DSS tương tác**:
  - Điều kiện Rủi ro (`MaxEMV`, `OLij`, `MinEOL`, `EVWPI`, `EVPI`, quyết định mua thông tin).
  - Mô hình Nhiều yếu tố (`MFEP`: `FWi`, `FEij`, `TWE`).
  - 5 tiêu chuẩn Điều kiện Không chắc chắn (`Maximax`, `Maximin`, `Đồng đều ngẫu nhiên`, `Hurwicz`, `Minimax tiếc nuối`).
  - Sinh đề ngẫu nhiên không giới hạn kèm lời giải 6 bước tự động + **Solver** tự nhập đề để dò đáp án.
- **Luyện Bắt lỗi & Nháp DFD**: Bấm trực tiếp tìm lỗi vi phạm Luật vàng trên SVG và luyện bước nháp phân loại/bảo toàn luồng.
- **Thi thử tự luận bấm giờ thang điểm 10**: 45/60/90 phút gồm 3 câu Tự luận lý thuyết (5đ) + 1 bài DSS ngẫu nhiên (3đ) + 2 câu tự luận DFD (2đ).

## Cài đặt & Chạy Local

```bash
npm install
npm run dev
```

## Chạy Test & Build Production

```bash
npm test
npm run build
```

## Tech Stack
- React 19 + TypeScript + Vite
- Tailwind CSS v4 + Lucide Icons
- Vitest (unit test kiểm chứng động cơ tính toán DSS)
