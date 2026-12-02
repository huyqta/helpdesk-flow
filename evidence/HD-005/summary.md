# HD-005 — Tóm tắt tách module, controller và service trong NestJS

- **Ngày kiểm chứng:** 2026-12-02
- **Môi trường:** macOS · Node.js `v24.22.0` · npm `11.19.1` · `@nestjs/cli@11.0.24`
- **Nhật ký thô:** [checkpoint.log](checkpoint.log)
- **Mã bàn giao:**
  - [api/package.json](../../api/package.json) · [api/package-lock.json](../../api/package-lock.json)
  - [api/src/main.ts](../../api/src/main.ts)
  - [api/src/app.module.ts](../../api/src/app.module.ts) · [api/src/app.controller.ts](../../api/src/app.controller.ts)
  - [api/src/tickets/tickets.module.ts](../../api/src/tickets/tickets.module.ts)
  - [api/src/tickets/tickets.controller.ts](../../api/src/tickets/tickets.controller.ts) · [api/src/tickets/tickets.controller.spec.ts](../../api/src/tickets/tickets.controller.spec.ts)
  - [api/src/tickets/tickets.service.ts](../../api/src/tickets/tickets.service.ts) · [api/src/tickets/tickets.service.spec.ts](../../api/src/tickets/tickets.service.spec.ts)

## 1. Kết quả kiểm chứng

- **Checkpoint `labs/HD-005/main.ts` (`PORT=3000`):**
  - `GET /health` → `200 OK` (`{"status":"ok"}`)
  - `POST /tickets` → `201 Created` (trả về phiếu với UUID và `status: "OPEN"`)
  - `GET /tickets/unknown` → `404 Not Found` (`{"message":"Không thấy phiếu","error":"Not Found","statusCode":404}`)
- **Build (`npm --prefix api run build`):** `nest build` exit `0`.
- **Unit test (`npm --prefix api test`):** **3/3 suites, 7/7 tests pass** (`app.controller.spec.ts`, `tickets.service.spec.ts`, `tickets.controller.spec.ts`).
- **Tích hợp `curl` sau khi tách module:** xác nhận `GET /health` (`200`), `POST /tickets` (`201`), `GET /tickets/<id>` (`200` đúng phiếu vừa tạo), và `GET /tickets/unknown` (`404`).

## 2. Tự giải thích (Bài tự làm)

**Đơn vị nào nên biết HTTP status, đơn vị nào nên chịu trách nhiệm quy tắc nghiệp vụ?**

- **Controller (`TicketsController`, `AppController`)** thuộc tầng giao tiếp HTTP (transport layer): chịu trách nhiệm định tuyến (`@Get`, `@Post`), đọc tham số từ request (`@Body`, `@Param`), và quyết định/trả về **HTTP status code** phù hợp (ví dụ `201 Created`, `200 OK`, hoặc ánh xạ lỗi nghiệp vụ sang mã HTTP).
- **Service (`TicketsService`)** thuộc tầng nghiệp vụ (domain/application layer): chịu trách nhiệm thực thi **quy tắc nghiệp vụ** (khởi tạo UUID, gán trạng thái mặc định `'OPEN'`, quản lý `Map` lưu trữ) và không nên phụ thuộc vào `Request`/`Response` của HTTP. Khi không tìm thấy dữ liệu, `TicketsService` ném `NotFoundException` (trong bài lab này dùng sẵn exception của NestJS để framework tự ánh xạ sang 404; ở hệ thống lớn hơn có thể ném lỗi domain thuần rồi để controller hoặc exception filter ánh xạ sang HTTP status).

## 3. Tiêu chí bàn giao HD-005

- [x] Khởi tạo project NestJS trong `api/` với `api/package-lock.json`.
- [x] Tách `TicketsModule`, `TicketsController`, `TicketsService` thành các tệp riêng trong `api/src/tickets/`.
- [x] Tạo được phiếu (`POST /tickets`) rồi gọi `GET /tickets/:id` theo `id`; `id` sai trả `404`.
- [x] Controller không truy cập `Map` trực tiếp mà gọi qua `TicketsService` (Dependency Injection).
- [x] Đầy đủ comment giải thích mục đích và kiến thức NestJS trong mã nguồn và test.
- [x] Lưu bằng chứng tại `evidence/HD-005/`.
