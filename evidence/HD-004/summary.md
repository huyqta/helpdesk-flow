# HD-004 — Tóm tắt mở rộng máy chủ HTTP thuần bằng TypeScript

- **Ngày kiểm chứng:** 2026-12-02
- **Môi trường:** macOS · Node.js `v24.22.0` · TypeScript (`tsc` 7.0.2)
- **Nhật ký thô:** [checkpoint.log](checkpoint.log)
- **Mã bàn giao:**
  - [starter/tsconfig.json](../../starter/tsconfig.json)
  - [starter/node-labs/ticket-payload.mts](../../starter/node-labs/ticket-payload.mts)
  - [starter/node-labs/http-app.mjs](../../starter/node-labs/http-app.mjs)
  - [starter/node-labs/http-app.test.mjs](../../starter/node-labs/http-app.test.mjs)
  - [starter/package.json](../../starter/package.json) · [starter/package-lock.json](../../starter/package-lock.json)

## 1. Kết quả kiểm chứng

- **Checkpoint `labs/HD-004.mts` (PORT=3104):**
  - `GET /health` → `200 OK`
  - `POST /tickets` hợp lệ → `201 Created` kèm header `location: /tickets/<uuid>`
  - `POST /tickets` với `title` toàn khoảng trắng → `400 Bad Request` (`invalid_title`)
  - `POST /tickets` vượt quá 16 KiB → `413 Payload Too Large` (`too_large`)
- **Typecheck (`tsc -p starter/tsconfig.json --noEmit`):** exit `0`.
- **Unit test (`npm --prefix starter test`):** **13/13 pass** (9 test HTTP cho `/health`, `/tickets`, `/tickets/:id`, 400/404/405/413 + 4 test `stream-copy.mjs`).
- **Tích hợp `curl` trên `starter/node-labs/http-server.mjs` (PORT=3105):** xác nhận đủ `200`, `201` + `location`, `400`, `404`, `413` và `GET /tickets` danh sách rỗng `[]`.

## 2. Tự giải thích (Bài tự làm)

**Khi TypeScript báo `title` là `string`, lúc nhận dữ liệu từ trình duyệt còn cần kiểm tra gì?**
TypeScript chỉ kiểm tra kiểu tĩnh ở **compile time** và bị xóa hoàn toàn khi chạy; dữ liệu từ trình duyệt đi qua mạng dưới dạng chuỗi byte/JSON không đáng tin (`unknown`). Vì vậy ở **runtime** vẫn phải kiểm tra:
1. Giới hạn kích thước body (16 KiB) trước khi ghép/parse để tránh tốn RAM.
2. Parse JSON an toàn (`try/catch`) vì payload có thể hỏng cú pháp.
3. Kiểm tra cấu trúc đối tượng (`payload !== null && typeof payload === 'object' && 'title' in payload`), kiểu thực tế (`typeof payload.title === 'string'`), và ràng buộc nghiệp vụ (`payload.title.trim().length > 0`, không rỗng hoặc toàn khoảng trắng).

## 3. Tiêu chí bàn giao HD-004

- [x] `201` kèm `Location` với dữ liệu hợp lệ.
- [x] `400` cho `title` rỗng / JSON hỏng, `413` cho body quá cỡ, đường dẫn lạ vẫn `404`.
- [x] `GET /tickets` liệt kê phiếu và có test cho danh sách rỗng.
- [x] Lưu bằng chứng tại `evidence/HD-004/`.
