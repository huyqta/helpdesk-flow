import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

/**
 * Điểm khởi động (entrypoint) của ứng dụng NestJS.
 * - `NestFactory.create(AppModule)` khởi tạo IoC container (Dependency Injection)
 *   từ module gốc `AppModule`, quét toàn bộ module con, controller và provider.
 */
async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);

  // Cloud Run hoặc PaaS cung cấp biến môi trường PORT; khi chạy local mặc định dùng 3000.
  const port = Number(process.env.PORT ?? 3000);

  // Mặc định bind vào 127.0.0.1 để an toàn khi chạy local (tránh mở ra mạng LAN ngoài ý muốn);
  // trên container/Cloud Run có thể đặt BIND_HOST=0.0.0.0 để nhận traffic từ bên ngoài.
  const host = process.env.BIND_HOST ?? '127.0.0.1';

  await app.listen(port, host);
}

// Dùng `void` để báo cho ESLint/TypeScript biết ta cố ý không await ở top-level.
void bootstrap();
