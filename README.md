# HelpDesk Flow

Chương trình học qua dự án bằng tiếng Việt. Anh tự xây hệ thống xử lý yêu cầu hỗ trợ cho một nhóm dịch vụ nhỏ. Học Node.js làm nền, chuyển sang NestJS và PostgreSQL, triển khai giao diện React và đưa cả hệ thống qua quy trình CI/CD trên Google Cloud và Cloudflare.

Kế hoạch 16 tuần, 10–12 giờ mỗi tuần. 28 bài gồm khoảng 148 giờ thực hành có hướng dẫn. Thời gian còn lại dùng để đọc thêm, tự làm lại, xử lý lỗi và kiểm chứng. Có thể phát triển React từ HD-014 sau khi qua HD-008 trong lúc xây lớp dữ liệu, rồi ghép lại ở HD-016.

## Mở đầu

1. Đọc [yêu cầu và bài demo tốt nghiệp](docs/requirements.md).
2. Làm [HD-001](issues/HD-001.md) rồi [HD-002](issues/HD-002.md). Thử giải thích event loop trước khi xem kết quả.
3. Bắt đầu [HD-003](issues/HD-003.md) với mã trong `starter/`.

| Tuần | Nội dung | Bài | Giờ | Bằng chứng qua mốc |
| --- | --- | --- | ---: | --- |
| 1–2 | Nền tảng và Node.js | [HD-001](issues/HD-001.md) – [HD-004](issues/HD-004.md) | 17 | Giải thích thứ tự thực thi bất đồng bộ và chạy được máy chủ HTTP cục bộ. |
| 3–4 | NestJS và lát cắt nghiệp vụ đầu tiên | [HD-005](issues/HD-005.md) – [HD-008](issues/HD-008.md) | 19 | Máy chủ NestJS tạo và đọc phiếu, có kiểm tra dữ liệu và kiểm thử tự động. |
| 5–7 | Dữ liệu, xác thực và quyền | [HD-009](issues/HD-009.md) – [HD-013](issues/HD-013.md) | 29 | PostgreSQL lưu bền vững, hai vai trò chỉ truy cập tài nguyên được cấp và thao tác đồng thời giữ đúng lịch sử. |
| 8–10 | React từ giao diện tĩnh đến luồng thật | [HD-014](issues/HD-014.md) – [HD-018](issues/HD-018.md) | 26 | Hai vai trò hoàn thành công việc qua giao diện, kể cả khi tải chậm, phiên hết hạn hoặc dữ liệu vừa thay đổi. |
| 11–12 | Đóng gói và tích hợp liên tục | [HD-019](issues/HD-019.md) – [HD-021](issues/HD-021.md) | 16 | Pull request lỗi bị chặn. Container backend khởi động được từ bản build sạch. |
| 13–14 | Triển khai staging trên GCP và Cloudflare | [HD-022](issues/HD-022.md) – [HD-025](issues/HD-025.md) | 24 | Trình duyệt dùng Cloudflare Pages và NestJS trên Cloud Run với đăng nhập, dữ liệu bền vững và triển khai tự động. |
| 15–16 | Phát hành, rollback và bàn giao | [HD-026](issues/HD-026.md) – [HD-028](issues/HD-028.md) | 17 | Có bản demo production giới hạn truy cập theo ứng dụng, diễn tập khôi phục và dọn được tài nguyên học. |

## Tài liệu dự án

- [Kiến trúc](docs/architecture.md), [quyết định tách lớp](docs/adr/001-modular-monolith.md), [phát hành](docs/adr/002-delivery.md) và [phiên](docs/adr/003-sessions.md).
- [Ví dụ cấu hình](docs/snippets.md), [nhật ký học](docs/learning-journal.md) và [runbook](docs/runbook.md).
- [Đặc tả](pla/project-spec.yaml), [lộ trình và quan hệ phụ thuộc](pla/roadmap.json), [trạng thái kiểm chứng](evidence/README.md).

Mã khởi đầu trong `starter/` gồm máy chủ Node.js mẫu và ba bài test tự động. Anh xây sản phẩm theo từng bài. Các bài thực hành và tiêu chí qua từng mốc nằm trong `issues/` và `pla/roadmap.json`.

## Học trên GitHub

- Mở [HD-001](https://github.com/huyqta/helpdesk-flow/issues/1) để bắt đầu. Xem [toàn bộ 28 GitHub Issues](https://github.com/huyqta/helpdesk-flow/issues).
- Bài [HD-022](https://github.com/huyqta/helpdesk-flow/issues/21) hướng dẫn dựng hạ tầng Google Cloud bằng Terraform.
- Xem [ví dụ stream ở nhánh tham khảo](https://github.com/huyqta/helpdesk-flow/tree/reference/reference) sau khi làm HD-003.

## Hướng dẫn thực hành v1.3

Mỗi bài có điểm bắt đầu, lệnh chạy, kết quả để đối chiếu, xử lý lỗi và bài tự làm. Các ví dụ có thể chạy nằm trong `labs/`; mỗi bài liên kết đúng mã nguồn cần dùng. Các bước tích hợp đưa kết quả của từng checkpoint vào sản phẩm. Xem [phạm vi kiểm chứng](evidence/pla-1.3.md) trước khi chạy các bài cloud.
