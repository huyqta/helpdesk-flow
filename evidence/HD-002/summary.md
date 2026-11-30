# HD-002 — Tóm tắt chuẩn bị môi trường và kiểm tra lần chạy đầu

- **Ngày kiểm chứng:** 2026-12-01
- **Hệ điều hành / Shell:** Windows (amd64) · PowerShell (`pwsh`)
- **Commit:** `c75b92a`
- **Nhật ký thô:** [smoke.log](smoke.log)

## 1. Phiên bản công cụ đã kiểm tra

| Công cụ | Kết quả kiểm tra | Ghi chú |
| --- | --- | --- |
| Node.js (`node --version`) | `v24.12.0` | Đạt yêu cầu nhánh Node 24 LTS (`starter/.nvmrc`: `24`). |
| npm (`npm --version`) | `11.6.2` | Hoạt động bình thường. |
| Git (`git --version`) | `git version 2.52.0.windows.1` | Hoạt động bình thường. |
| Docker (`docker version`) | Client `29.9.3`, Compose `v5.7.0` | **Daemon chưa chạy** (lỗi kết nối pipe `dockerDesktopLinuxEngine`, exit `1`). |

## 2. Kết quả cài đặt, unit test và smoke test

- `npm --prefix starter ci --offline`: thành công (`up to date`, exit code `0`).
- `npm --prefix starter test`: **3/3 test pass** (`GET /health` 200, đường dẫn lạ 404, sai phương thức 405).
- Smoke test `http-server.mjs` trên cổng `3000`:
  - `GET /health` → HTTP `200 OK`, body `{"status":"ok"}` (khớp với `docs/environment.md`).
  - `GET /missing` → HTTP `404`.
  - Sau khi dừng tiến trình máy chủ → `curl` báo không kết nối được (`exit code 7`).
- Kiểm tra cổng `3100`: đang có tiến trình chạy sẵn trả `{"status":"ok"}` ở `/health` và `404` ở `/missing`; cổng `3000` không bị chiếm trước khi chạy test.

## 3. Trạng thái Docker (xử lý trước HD-009)

- **Trạng thái hiện tại:** Đã cài Docker Desktop CLI (`29.9.3`) và Docker Compose (`v5.7.0`), nhưng **Docker daemon chưa khởi động** nên chưa chạy được container.
- **Việc cần làm trước HD-009:** Mở **Docker Desktop**, bật tích hợp **WSL 2**, sau đó kiểm tra lại bằng `docker version`, `docker compose version` và `docker run --rm hello-world`.

## 4. Bài tự làm

- **Đổi cổng sang `3100`:** Dùng biến môi trường `PORT=3100` (hoặc `$env:PORT = '3100'` trong PowerShell) để tách khỏi cổng mặc định `3000`; kiểm tra cổng `3000` không có tiến trình bài học lắng nghe.
- **Thông tin cần gửi để người khác tái hiện lỗi môi trường:**
  1. Hệ điều hành, kiến trúc CPU và shell đang dùng (vd: Windows/WSL 2 Ubuntu/macOS, `pwsh`/`bash`).
  2. Phiên bản công cụ (`node -v`, `npm -v`, `git --version`, `docker version`).
  3. Mã commit Git hiện tại và lockfile (`package-lock.json`).
  4. Thư mục đứng khi chạy lệnh (`pwd`), câu lệnh chính xác và các biến môi trường liên quan (như `PORT`).
  5. Toàn bộ thông báo lỗi, mã thoát (exit code) và log đã che thông tin nhạy cảm (token, cookie, mật khẩu).

## 5. Tiêu chí bàn giao HD-002

- [x] Bộ test báo 3 test pass, `/health` trả 200 và tắt máy chủ thành công.
- [x] Ghi rõ Docker có chạy được hay phải xử lý sau trước HD-009.

