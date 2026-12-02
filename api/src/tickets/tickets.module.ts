import { Module } from '@nestjs/common';
import { TicketsController } from './tickets.controller';
import { TicketsService } from './tickets.service';

/**
 * Feature Module đóng gói toàn bộ thành phần liên quan đến nghiệp vụ phiếu hỗ trợ (Tickets).
 * - `controllers`: Khai báo `TicketsController` để NestJS đăng ký các route `/tickets/*`.
 * - `providers`: Đăng ký `TicketsService` vào DI container của module này (mặc định là singleton),
 *   giúp NestJS tạo một thực thể duy nhất và tiêm vào `TicketsController`.
 */
@Module({
  controllers: [TicketsController],
  providers: [TicketsService],
})
export class TicketsModule {}
