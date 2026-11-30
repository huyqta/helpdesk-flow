# Chuẩn bị môi trường và kiểm tra nhanh

Bài đầu chỉ cần Git, Node.js 24 và npm. PostgreSQL, Terraform và tài khoản cloud bắt đầu ở milestone tương ứng. Công cụ cloud không cần thiết để chạy mã khởi đầu.

- Windows. Trong PowerShell, cài Ubuntu với `wsl --install -d Ubuntu` nếu máy chưa có. Khởi động lại khi Windows yêu cầu. Mở Ubuntu và lưu bản học trong thư mục Linux, ví dụ `~/projects/helpdesk-flow`. Bật tích hợp WSL 2 trong Docker Desktop trước HD-009.
- macOS. Kiểm tra Git bằng `git --version`, dùng `xcode-select --install` nếu thiếu công cụ. Dùng Bash khi chạy các câu lệnh của khóa. Cài Docker Desktop đúng kiến trúc máy trước bài PostgreSQL.
- Linux. Kiểm tra Git và Bash. Cài Docker Engine và plugin Compose từ hướng dẫn Docker cho bản phân phối. Dùng Docker Desktop hoặc Docker Engine theo cấu hình máy đã có.

Cài Node.js 24 từ [trang chính thức](https://nodejs.org/en/download/) hoặc dùng `nvm install 24` và `nvm use 24` nếu đã có nvm. Chạy `node -v`, `npm -v`, `git --version`. Lưu bản vá thực tế vào nhật ký. Bài mẫu được kiểm tra trong Linux với Node.js 24.22.3 và npm 11.19.1. Chốt bản vá và lưu lockfile khi tạo api, web và workflow.

```bash
cd starter
npm ci
npm test
npm run lab:http
```

Giữ terminal trên mở và từ một terminal khác chạy `curl -i http://127.0.0.1:3000/health`. Kỳ vọng ba test pass, HTTP 200 và `{"status":"ok"}`. Đường dẫn lạ trả 404. Dừng bằng Ctrl+C và thử gọi lại để thấy kết nối đã đóng.

Nếu localhost báo kết nối bị từ chối, xem terminal máy chủ có lỗi khởi động. Nếu `EADDRINUSE`, chọn cổng khác với `PORT=3100 npm run lab:http`. Nếu dùng PowerShell trực tiếp, gọi `curl.exe` thay cho `curl` và đặt biến qua `$env:PORT = '3100'`. Các bài sau mặc định dùng Bash. Nếu `npm ci` sai thư mục, kiểm tra `pwd` và `ls` để thấy package.json cùng package-lock.json.

Trước HD-009 chạy `docker version`, `docker compose version` và `docker run --rm hello-world`. Phải thấy được server Docker và chạy được container thì mới vào bài database. Nếu daemon không truy cập được, mở Docker Desktop hoặc kiểm tra dịch vụ Docker trước khi thử lại. Ghi OS, shell, phiên bản công cụ, mã thoát và việc đã dừng máy chủ. Khi tới HD-022, cần GCP project học có billing, Terraform, Google Cloud CLI, tài khoản GitHub và quyền Cloudflare với tên miền có thể thêm subdomain. Tài liệu kiến trúc mô tả bước quyết định chi phí trước apply.
