# Phạm vi kiểm chứng

| Hạng mục | Kết quả | Chứng cứ |
| --- | --- | --- |
| Cấu trúc chương trình | Đã chạy kiểm tra chế độ strict và JSON Schema. 28 bài, 7 mốc có tiêu chí qua mốc, đồ thị phụ thuộc không chu trình. | [Kết quả kiểm tra](roadmap.log) |
| Mã khởi đầu trên Linux x86_64 | Đã chạy từ clone sạch ngày 30/11/2026 với Node.js 24.22.3 và npm 11.19.1. Ba test đạt. Smoke có 200 và 404, xác nhận cổng đóng sau khi dừng máy chủ. | [Nhật ký chạy](starter/linux.log) |
| Mẫu bất đồng bộ và ví dụ stream ở nhánh tham khảo | Thứ tự A B C D. Tệp sao chép trùng SHA-256. Lỗi nguồn thiếu và đích tồn tại trả mã khác 0. | [Nhật ký chạy](starter/linux.log) |
| Trọn bài học và phát hành | Việc thực hành của học viên, Windows/macOS, NestJS, React, Docker, Terraform, hai nền tảng cloud và workflow GitHub chưa chạy đầu cuối. | Các bài giữ trạng thái draft/unverified cho tới khi chứng cứ của bài đầy đủ. |

Mã commit đầu nhật ký là snapshot Git local dùng để clone và chạy. Mã kiểm tra của các tệp đã chạy nằm trong bản bàn giao dùng để kiểm chứng. Lời giải hoàn chỉnh của capstone sẽ được bổ sung khi có triển khai và bằng chứng kiểm thử từng giai đoạn.

Để ghi một lượt kiểm chứng, lưu lệnh, thời điểm, môi trường, mã thoát, commit, log đã lọc và mã kiểm tra của artifact liên quan. Đính kèm bước dọn tài nguyên và phạm vi hệ điều hành đã thử.
