# Nhật ký học

## Mẫu một buổi

- Bài, ngày, thời lượng, mã commit.
- Dự đoán trước khi chạy và đầu ra quan sát được.
- Một lỗi đã tái hiện, giả thuyết, phép kiểm tra và kết luận.
- Một quyết định kỹ thuật cùng phương án còn lại đã cân nhắc.
- Đường dẫn bằng chứng không kèm cookie, token, dữ liệu thật hoặc Terraform state.
- Câu hỏi anh có thể giải thích bằng lời của mình vào buổi sau.

## HD-001 — Đọc đường đi của một yêu cầu tạo phiếu

- **Bài:** HD-001 | **Ngày:** 2026-12-01 | **Môi trường:** Windows (pwsh), Node.js `v24.12.0` | **Commit:** `c75b92a`
- **Bằng chứng:** [checkpoint.log](../evidence/HD-001/checkpoint.log)

### 1. Sơ đồ luồng tạo phiếu & phân loại lỗi `400` / `500`

```text
[Trình duyệt (React / SPA)]
   │  1. Gửi HTTP POST /tickets (JSON payload)
   ▼
[Máy chủ (Node.js / NestJS)]  ──► Trả 400 Bad Request (lỗi dữ liệu nhập)
   │  2. Parse JSON & kiểm tra DTO/input
   │  3. Gọi DB (Promise / async I/O)
   ▼                                ▲
[Cơ sở dữ liệu (PostgreSQL)] ───────┘  4. Trả 500 Internal Server Error (lỗi máy chủ)
```

- **Lỗi dữ liệu nhập (`400 Bad Request`):** Xảy ra tại **Máy chủ** khi kiểm tra dữ liệu từ client gửi lên (JSON sai cú pháp, thiếu trường bắt buộc, sai kiểu dữ liệu, giá trị không hợp lệ).
- **Lỗi máy chủ (`500 Internal Server Error`):** Xảy ra tại **Máy chủ** khi dữ liệu đầu vào hợp lệ nhưng quá trình xử lý nội bộ gặp sự cố (bug/exception chưa bắt, mất kết nối hoặc timeout **Cơ sở dữ liệu**, lỗi I/O...).

### 2. Thực nghiệm Event Loop & Microtask Queue

- **Lệnh checkpoint:**
  ```bash
  node -e "console.log('A'); Promise.resolve().then(() => console.log('B')); console.log('C')"
  ```
- **Dự đoán & kết quả quan sát được:** `A`, `C`, `B` (mỗi chữ một dòng, exit code `0`).
- **Giải thích vì sao `B` chạy sau `C`:**
  - `console.log('A')` và `console.log('C')` là code đồng bộ, chạy ngay trên **Call Stack**.
  - `Promise.resolve().then(...)` đưa callback in `B` vào **Microtask Queue**, chưa chạy ngay.
  - Chỉ khi Call Stack trống (chạy xong `C`), Event Loop mới lấy callback từ Microtask Queue ra chạy để in `B`.

### 3. Bài tự làm

- **Thêm `queueMicrotask` trước `Promise`:**
  ```bash
  node -e "console.log('A'); queueMicrotask(() => console.log('Q')); Promise.resolve().then(() => console.log('B')); console.log('C')"
  ```
  - **Thứ tự in mới:** `A`, `C`, `Q`, `B` (exit code `0`). Cả `queueMicrotask` và `Promise.then` đều vào Microtask Queue và chạy theo thứ tự FIFO sau khi code đồng bộ kết thúc.
- **Khi chuyển từ Node.js thuần sang NestJS, phần nào vẫn xảy ra như cũ?**
  - NestJS vẫn chạy trên **Node.js runtime** và **Event Loop**, nên thứ tự Call Stack → Microtask Queue (`Promise` / `async-await`) → Macrotask/I/O không đổi.
  - Ranh giới HTTP (trình duyệt → máy chủ → database) và phân loại lỗi (`400` cho dữ liệu nhập qua DTO/ValidationPipe, `500` cho lỗi máy chủ/DB ngoài ý muốn) vẫn giữ nguyên bản chất.

### 4. Tự chấm năng lực (thang 0–2) *(anh điền/điều chỉnh theo thực tế)*

| Chủ đề | Điểm (0–2) | Ví dụ đã làm được (nếu đạt 2) |
| --- | --- | --- |
| JavaScript | _chưa điền_ | |
| SQL | _chưa điền_ | |
| Git | _chưa điền_ | |
| Docker | _chưa điền_ | |

### 5. Tiêu chí bàn giao HD-001

- [x] Ghi được `A`, `C`, `B` và giải thích vì sao callback chạy sau `C`.
- [x] Phân loại đúng lỗi dữ liệu nhập (`400`) và lỗi máy chủ (`500`).
- [x] Lưu lệnh, phiên bản, kết quả và mã thoát vào `evidence/HD-001/checkpoint.log`.

## HD-002 — Chuẩn bị môi trường và kiểm tra lần chạy đầu

- **Bài:** HD-002 | **Ngày:** 2026-12-01 | **Môi trường:** Windows (amd64), `pwsh` | **Commit:** `c75b92a`
- **Phiên bản thực tế:** Node.js `v24.12.0`, npm `11.6.2`, Git `2.52.0.windows.1`, Docker Client `29.9.3` / Compose `v5.7.0` (daemon chưa chạy).
- **Bàn giao & bằng chứng:** [summary.md](../evidence/HD-002/summary.md) · [smoke.log](../evidence/HD-002/smoke.log)
- **Tóm tắt kết quả:**
  - `npm --prefix starter ci --offline` thành công; `npm --prefix starter test` đạt **3/3 test**.
  - Smoke test `http-server.mjs`: `/health` trả `200` với `{"status":"ok"}`, `/missing` trả `404`, sau khi dừng server thì `curl` lỗi kết nối (`exit 7`).
  - **Lỗi môi trường đã gặp & xử lý:** Chạy `npm --prefix starter ci --offline` sai thư mục gây `EUSAGE` (thiếu `package-lock.json`); chạy đúng từ thư mục gốc thì thành công. Cổng `3100` đã có tiến trình chạy sẵn (`EADDRINUSE`), cần kiểm tra cổng trống trước khi khởi động server.
  - **Docker:** Daemon chưa chạy → cần mở Docker Desktop và bật tích hợp WSL 2 trước `HD-009`.
