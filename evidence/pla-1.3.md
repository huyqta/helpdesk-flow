# Kiểm chứng bài thực hành v1.3

Ngày kiểm tra 30/11/2026. Môi trường Linux x86_64, Node.js 24.22.3, npm 11.19.1.

| Phạm vi | Tín hiệu đã quan sát |
| --- | --- |
| Lộ trình | Validator chế độ strict và JSON Schema kiểm tra 28 bài, 7 mốc, đủ phụ thuộc và mã bài cũ. |
| Starter Node.js | Ba kiểm thử HTTP đạt với 200, 404 và 405. |
| HD-003, HD-004, HD-007, HD-011, HD-012 và HD-021 | So sánh hai tệp trùng nhau, xử lý EEXIST, HTTP 200/201/400/413, các assertion riêng đạt, phép đo local trả 100 thành công và 0 lỗi. |
| HD-005, HD-006 và HD-008 | Biên dịch NestJS 11 trước và sau patch trong môi trường TypeScript có decorator metadata. Chạy health, lấy OpenAPI và chạy ba test HTTP, tất cả đạt. |
| HD-009 và HD-013 | Chạy lược đồ và thử version trên PostgreSQL nhúng. Version tăng lên 1, yêu cầu cũ bị chặn và chỉ có một sự kiện. |
| HD-014 đến HD-017 | Build TypeScript và Vite 8.4.0 cho từng checkpoint React. |
| HD-018 | Đã thử Playwright. Tải Chromium trả 403, trình Chromium có sẵn cũng không khởi động được. Kịch bản chưa được chạy đến bước xác nhận. |
| Docker, GitHub Actions, Terraform và hai nền tảng cloud | Đã đọc cấu hình và kiểm tra cú pháp shell. Để trống trạng thái chạy đầu cuối vì môi trường không có Docker, Terraform, gcloud và chưa chạy bằng tài khoản cloud. |

Tín hiệu trên xác nhận từng đoạn mã và cấu hình trong phạm vi đã ghi. Tất cả bài vẫn ở `draft/unverified` cho đến khi quy trình và bài tích hợp đầy đủ có bằng chứng. Một số phần tích hợp mở rộng vẫn theo các bước triển khai của dự án, gồm nối xác thực và phân quyền vào Nest, ghép luồng người dùng thật trên React và kiểm thử phát hành trên cloud.
