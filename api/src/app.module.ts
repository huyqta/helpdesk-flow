import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TicketsModule } from './tickets/tickets.module';

/**
 * Module gốc (Root Module) của toàn bộ ứng dụng NestJS.
 * - `imports`: Nạp các feature module (như `TicketsModule`) để NestJS biết và khởi tạo
 *   toàn bộ controller, provider bên trong chúng.
 * - `controllers`: Các controller thuộc tầng gốc (ví dụ `/`, `/health`).
 * - `providers`: Các service dùng chung cho module gốc (`AppService`).
 */
@Module({
  imports: [TicketsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
