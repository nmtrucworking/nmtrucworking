# DATA_REQUIRED.md — Danh mục Dữ liệu & Minh chứng Bổ sung (Cập nhật sau Kiểm toán 31/10/2026)

Tài liệu này tổng hợp tình trạng minh chứng của portfolio sau đợt kiểm toán toàn diện ngày **31/10/2026**. Tuân thủ nghiêm ngặt nguyên tắc **Accuracy > Evidence > Clarity**, hệ thống **không tự tạo số liệu, danh hiệu hoặc ảnh minh chứng giả lập bằng AI**.

---

## 1. Tình trạng Minh chứng Đã Xác thực Thành công (Verified Assets)

Các tài liệu và bản scan dưới đây đã được đối chiếu trực tiếp qua kho lưu trữ `public/media/certificates/`, được trích xuất xác thực và xuất bản chính thức vào hệ thống dữ liệu:

| Mã Minh chứng | Loại Tài liệu | Đơn vị Cấp & Số Quyết định | Trạng thái |
|---|---|---|---|
| `media-cert-genai-2025` | Giấy khen Giải Khuyến khích Cuộc thi "Sáng tạo với Gen A.I." 2025 | Khoa QTKD, Trường ĐH Nguyễn Tất Thành (Số: 11/QTKD/2025, ngày 22/11/2025) | **VERIFIED** |
| `media-cert-siev-2026` | Chứng nhận Báo cáo viên tại Hội thảo Khoa học SIEV-2026 | Trường ĐH Nguyễn Tất Thành — Hiệu trưởng PGS. TS. Nguyễn Kim Hồng (15/10/2026) | **VERIFIED** |
| `media-cert-it-challenge-2026` | Giấy chứng nhận Tích cực Tham gia IT Solution Challenge 2026 | Khoa CNTT, Trường ĐH Nguyễn Tất Thành (Số: 26.2C/CNTT-K-CNTT) | **VERIFIED** |
| `media-trophy-it-challenge-2026` | Cúp pha lê lưu niệm IT Solution Challenge 2026 | Khoa CNTT, Trường ĐH Nguyễn Tất Thành | **VERIFIED** |
| `media-cert-kkit-2024` | Chứng nhận Đạt thành tích cao Cuộc thi Khoảnh khắc IT 2024 | Khoa CNTT, Trường ĐH Nguyễn Tất Thành (Số: 06L.KKIT-CNTT, ngày 22/11/2024) | **VERIFIED** |
| `media-cert-digital-content-2026` | Giấy chứng nhận Hoàn thành Khóa học "Sáng tạo nội dung số" | Trường ĐH Nguyễn Tất Thành (Số QĐ: 559/QĐ-NTT, ngày 13/03/2026) | **VERIFIED** |
| `media-cert-trung-thu-2026` | Giấy khen Thành tích Xuất sắc trong Công tác Tổ chức "Trung thu trao em 2026" | BCH Đoàn TNCS Hồ Chí Minh Xã An Ninh | **VERIFIED** |
| `media-niic-hero`, `architecture` | Ảnh giao diện thực tế và sơ đồ kiến trúc NIIC Platform | Nền tảng vận hành trực tiếp tại `https://nttu.startup.niic.vn` | **VERIFIED** |
| `media-hiramting-hero` | Ảnh chụp giao diện thực tế dự án freelance GS. TS. Hiram Ting | Triển khai Next.js 16 trên Cloudflare Workers | **VERIFIED** |

---

## 2. Danh mục Minh chứng Còn Thiếu hoặc Chờ Bổ sung Tùy chọn

### Nhóm A: Tư liệu Bổ sung Khuyến nghị (Optional Documentary Media)

Các mục dưới đây hiện đang hiển thị giao diện chờ minh chứng chuẩn mực (`status: "pending-upload"`). Việc bổ sung sẽ giúp phần hiển thị trực quan hơn:

1. **Ảnh chụp màn hình Cổng thông tin thành viên NJEC (`media-njec-member-portal`):**
   - **Mô tả:** Ảnh chụp thực tế giao diện hệ thống quản lý thành viên nội bộ do Ban Công nghệ phát triển.
   - **Yêu cầu bảo mật:** Cần làm mờ hoặc thay thế thông tin cá nhân (số điện thoại, email riêng) của các thành viên CLB trước khi tải lên.
   - **Vị trí lưu trữ đề xuất:** `public/media/roles/njec-member-portal.webp` (tỷ lệ 16:10 hoặc 16:9).

2. **Ảnh hoạt động tập huấn CLB NJEC tháng 07/2026 (`media-njec-activity-training-2026`):**
   - **Mô tả:** Ảnh chụp thực tế không gian lớp tập huấn kỹ năng hoặc buổi làm việc kỹ thuật đầu tháng 07/2026.
   - **Vị trí lưu trữ đề xuất:** `public/media/journey/njec-training-2026-07.webp`.

3. **Logo vector chính thức của tổ chức (Logos):**
   - Logo chính thức của NIIC / NTTU dạng SVG: `public/media/logos/niic.svg`.
   - Logo chính thức của CLB Nhà Khởi nghiệp Trẻ NJEC: `public/media/logos/njec.svg`.

4. **Ảnh nhóm làm việc NIIC Platform (2 thành viên):**
   - Ảnh làm việc nhóm hoặc buổi nghiệm thu kỹ thuật với Trung tâm NIIC: `public/media/projects/niic-platform/team.webp`.

---

### Nhóm B: Dữ liệu Bổ sung Tùy chọn trong Tương lai (Future Certifications & Roadmap)

Khi bạn tham gia và hoàn thành các chứng chỉ hoặc kỳ thi chuyên môn mới, có thể bổ sung vào `awards.json` kèm file scan theo cấu trúc chuẩn:

- **Chứng chỉ Ngoại ngữ:** TOEIC / IELTS (nếu muốn công khai trên portfolio ứng tuyển).
- **Chứng chỉ Chuyên môn Điện toán Đám mây / Dữ liệu:** AWS Certified Cloud Practitioner / Solutions Architect, Google Cloud, Azure Data Fundamentals...
- **Bản scan Giấy chứng nhận Vòng Chung kết NTTU Innovation Startup Challenge 2026** (Dự án Calmora / Senova) khi nhận bản giấy chính thức.

---

## 3. Quy trình Bổ sung Minh chứng Mới

Khi có tệp ảnh mới:
1. Đặt file định dạng `.webp`, `.png` hoặc `.svg` vào đúng thư mục tương ứng trong `public/media/` (`certificates/`, `projects/`, `roles/`, `journey/` hoặc `logos/`).
2. Khai báo mục trong `src/content/data/media.json` với `"src": "/media/..."`, cập nhật kích thước `width`, `height`, mô tả song ngữ `alt`, `caption` và đặt `"status": "verified"`.
3. Cập nhật ID tham chiếu trong `roles.json`, `journey.json` hoặc `awards.json`.
4. Chạy lệnh kiểm tra tính toàn vẹn dữ liệu:
   ```bash
   npm run validate-data
   npm run build
   ```
