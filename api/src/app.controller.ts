import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';

/**
 * Controller gốc phục vụ các endpoint hệ thống (như kiểm tra sức khỏe `/health`).
 * Tách biệt khỏi `TicketsController` để giữ rõ ranh giới: tài nguyên nghiệp vụ
 * nằm ở module riêng, còn healthcheck/metadata nằm ở tầng app.
 */
@Controller()
export class AppController {
  // NestJS tự động tiêm (inject) AppService thông qua constructor (Constructor Injection).
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  /**
   * Endpoint kiểm tra trạng thái sống của dịch vụ (liveness/readiness probe).
   * Trả về HTTP 200 OK kèm JSON `{"status": "ok"}`.
   */
  @Get('health')
  health(): { status: string } {
    return { status: 'ok' };
  }
}
