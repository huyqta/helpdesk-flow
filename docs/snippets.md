# Mã mẫu theo bài

## HD-009 — PostgreSQL cục bộ

Tạo `compose.yaml` ở gốc. Thông tin bên dưới dành cho dữ liệu giả trên máy cá nhân.

```yaml
services:
  db:
    image: postgres:17
    environment:
      POSTGRES_USER: helpdesk
      POSTGRES_PASSWORD: local-demo-only
      POSTGRES_DB: helpdesk
    # Chỉ mở cổng trên máy đang học.
    ports:
      - "127.0.0.1:5432:5432"
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U helpdesk -d helpdesk"]
      interval: 5s
      timeout: 3s
      retries: 12
    volumes:
      - helpdesk-db:/var/lib/postgresql/data
volumes:
  helpdesk-db:
```

Chạy `docker compose up -d db`, sau đó `docker compose ps` và kiểm tra db báo healthy. Dùng biến môi trường local `export DATABASE_URL=postgresql://helpdesk:local-demo-only@127.0.0.1:5432/helpdesk`. Cơ sở dữ liệu kiểm thử phải có tên riêng. Dừng bằng `docker compose stop db` để giữ volume. Chọn cổng ngoài khác nếu 5432 đang bận và cập nhật DATABASE_URL cùng lúc.

## HD-016 — Vite proxy

Trong `web/vite.config.ts`, giữ plugin React và thêm cấu hình server. Mã gọi backend dùng base URL `/api` ở local, URL HTTPS của backend ở cloud.

```ts
server: {
  proxy: {
    '/api': {
      target: 'http://127.0.0.1:3000',
      // API NestJS khai báo /auth và /tickets ở gốc.
      rewrite: path => path.replace(/^\/api(?=\/|$)/, ''),
    },
  },
},
```

Trong trình duyệt gọi `/api/health` từ cùng hostname đang chạy web. Kiểm tra proxy trả nội dung API. Môi trường local cấu hình cho phép đúng origin Vite, chẳng hạn `http://localhost:5173`.

## HD-019 — Ảnh chạy NestJS

Tạo `api/Dockerfile` sau khi có package-lock.json, script build, script migrate:up và thư mục migrations.

```dockerfile
FROM node:24-bookworm-slim AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:24-bookworm-slim
WORKDIR /app
ENV NODE_ENV=production
COPY package*.json ./
RUN npm ci --omit=dev
COPY --from=build --chown=node:node /app/dist ./dist
COPY --from=build --chown=node:node /app/migrations ./migrations
USER node
CMD ["node", "dist/main.js"]
```

Chốt patch hoặc digest của base image trước khi phát hành. Trong main dùng `await app.listen(Number(process.env.PORT ?? 3000), '0.0.0.0')` và `app.enableShutdownHooks()`. Chạy `docker run --rm -e PORT=3100 -p 127.0.0.1:3100:3100 helpdesk-api:local` khi biến DB đã được cấu hình theo môi trường. Với Docker Compose, đặt API và database cùng network và dùng hostname `db` cho kết nối.

## HD-020 và HD-025 — Trình tự workflow

```text
pull_request   → lint, build, unit, migrate-db-test, test HTTP, test trình duyệt
push main      → chạy lại kiểm tra trên đúng commit → đóng gói → staging
workflow_dispatch trên main → chọn release đã kiểm tra → production
```

Tách workflow gọi lại với `workflow_call` để dùng một định nghĩa kiểm tra. Job deploy đặt `needs` trỏ tới job kiểm tra của chính workflow. Chỉ job GCP cần quyền `id-token: write`. Với rollback hoặc phát hành sửa lỗi, dùng cùng nhóm concurrency và tránh hủy job migration đang chạy. Dùng database migrate một lượt trong mỗi môi trường và ghi revision/digest từ đầu ra đã khử dữ liệu nhạy cảm.

Các đoạn PostgreSQL, Vite, Docker và workflow ở đây là hướng dẫn thực hành. Xem bảng trạng thái ở evidence/README.md.
