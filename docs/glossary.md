# Bảng thuật ngữ

| Thuật ngữ | Nghĩa và ví dụ trong dự án |
| --- | --- |
| Runtime | Môi trường thực thi. Node.js chạy chương trình JavaScript, mở cổng và xử lý request. |
| Framework | Khung tổ chức chương trình. NestJS định tuyến và gắn controller với service. |
| JavaScript / TypeScript | JavaScript chạy lúc thực thi, TypeScript kiểm tra kiểu trước khi chạy. Payload HTTP vẫn cần kiểm tra khi nhận. |
| React / JSX (JavaScript XML) | React tổ chức giao diện thành component. JSX là phần mở rộng cú pháp để viết markup trong JavaScript, ví dụ một TicketRow. |
| Event loop / Promise | Event loop điều phối callback. Promise biểu diễn kết quả có thể hoàn thành sau, ví dụ truy vấn database. |
| I/O (Input/Output) | Nhập/xuất. Đọc tệp và truy vấn qua mạng đều là I/O. |
| CPU (Central Processing Unit) | Bộ xử lý trung tâm. Vòng lặp tính toán chiếm thời gian trên luồng JavaScript. |
| Stream / backpressure | Dữ liệu từng khối và cơ chế làm chậm bên đọc khi bên ghi chưa theo kịp. Ví dụ sao chép tệp lớn. |
| API (Application Programming Interface) | Giao diện lập trình ứng dụng. React gửi POST tới API để tạo phiếu. |
| HTTP (Hypertext Transfer Protocol) | Giao thức truyền siêu văn bản. GET /health hỏi trạng thái máy chủ. |
| HTTPS (Hypertext Transfer Protocol Secure) | HTTP qua kết nối mã hóa và xác minh máy chủ. Cookie Secure chỉ gửi qua kết nối phù hợp. |
| TCP (Transmission Control Protocol) | Giao thức điều khiển truyền vận. Bài local mở cổng TCP 3000. |
| URL (Uniform Resource Locator) | Địa chỉ tài nguyên. URL danh sách có thể mang bộ lọc. |
| JSON (JavaScript Object Notation) | Định dạng dữ liệu văn bản. API trả JSON chứa ID và trạng thái phiếu. |
| ID (Identifier) | Định danh. Dùng ID để liên kết phiếu với lịch sử. |
| DTO (Data Transfer Object) | Đối tượng truyền dữ liệu. CreateTicketDto quy định dữ liệu tạo phiếu. |
| OpenAPI / Swagger | Đặc tả hợp đồng HTTP và công cụ xem hợp đồng. Dùng để đọc payload và mã phản hồi trước khi viết form. |
| Dependency injection | Đưa phụ thuộc từ bên ngoài vào lớp. NestJS cấp TicketService cho controller. |
| SQL (Structured Query Language) | Ngôn ngữ truy vấn có cấu trúc. SELECT lấy phiếu theo người tạo. |
| DB (Database) | Cơ sở dữ liệu. PostgreSQL giữ bản ghi qua lần restart app. |
| Transaction / migration | Giao dịch nhóm thay đổi cùng thành công hoặc cùng hủy. Migration là thay đổi lược đồ có phiên bản. |
| Auth / session | Xác thực xác định ai đang gọi, phân quyền xác định họ được làm gì. Session ghi nhận phiên đăng nhập có hạn. |
| CORS (Cross-Origin Resource Sharing) | Chia sẻ tài nguyên giữa các origin. Chỉ origin web hợp lệ được trình duyệt cho đọc phản hồi chứa dữ liệu phiên. |
| CSRF (Cross-Site Request Forgery) | Giả mạo yêu cầu liên trang. Máy chủ kiểm tra Origin trên thao tác ghi từ trình duyệt. |
| SPA (Single-Page Application) | Ứng dụng một trang. React Router mở chi tiết phiếu mà không cần tải tài liệu mới. |
| CI (Continuous Integration) | Tích hợp liên tục. Workflow chạy test và build khi có pull request. |
| CD (Continuous Delivery) | Chuyển giao liên tục. Bản đã kiểm tra sẵn sàng để người có quyền chọn phát hành production. |
| CD (Continuous Deployment) | Triển khai liên tục. Staging tự nhận commit đã qua kiểm tra. |
| GCP (Google Cloud Platform) | Nền tảng đám mây của Google. Khóa dùng Cloud Run và Cloud SQL. |
| IAM (Identity and Access Management) | Quản lý danh tính và quyền truy cập. Tài khoản runtime chỉ đọc các secret được cấp. |
| OIDC (OpenID Connect) | Chuẩn nhận dạng trên OAuth 2.0. GitHub Actions cấp token OIDC cho luồng xác thực Google Cloud. |
| Workload Identity Federation | Liên kết danh tính workload. GCP chấp nhận danh tính từ repo và ref đã cấu hình. |
| IaC (Infrastructure as Code) | Hạ tầng dưới dạng mã. Terraform plan cho biết tài nguyên nào dự kiến thay đổi. |
| DNS (Domain Name System) | Hệ thống tên miền. DNS giúp phân giải tên app-stg và api-stg. |
| NEG (Network Endpoint Group) | Nhóm điểm cuối mạng. Serverless NEG kết nối bộ cân bằng tải với Cloud Run. |
| OS (Operating System) / WSL (Windows Subsystem for Linux) | Hệ điều hành / môi trường Linux trên Windows. WSL 2 giúp chạy lệnh Bash giống môi trường học. |
| E2E (End-to-End) | Kiểm thử đầu cuối. Playwright chạy từ thao tác trình duyệt đến backend và database. |
| RTO (Recovery Time Objective) | Mục tiêu thời gian khôi phục. Đối chiếu với số phút hệ thống không phục vụ trong diễn tập. |
| RPO (Recovery Point Objective) | Mục tiêu điểm khôi phục dữ liệu. So điểm khôi phục với thời điểm sự cố để biết lượng dữ liệu có thể mất. |
| Smoke test / rollback | Kiểm tra nhanh chức năng trọng yếu / quay lại bản từng hoạt động. Ví dụ gọi health rồi thử đăng nhập sau khi đổi revision. |
| IP (Internet Protocol) | Giao thức Internet. Địa chỉ 127.0.0.1 chỉ tới máy đang dùng. |
| SIGTERM (Signal Terminate) | Tín hiệu yêu cầu tiến trình dừng. Docker gửi tín hiệu để ứng dụng đóng kết nối database trước khi thoát. |
| KiB (Kibibyte) | Đơn vị bằng 1.024 byte. Bài HTTP thuần giới hạn body ở 16 KiB. |
| LTS (Long-Term Support) | Hỗ trợ dài hạn. Khóa chốt Node.js nhánh 24 LTS. |
| CLI (Command-Line Interface) | Giao diện dòng lệnh. Wrangler CLI đưa bản build lên Cloudflare Pages. |
