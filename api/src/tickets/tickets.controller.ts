import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { TicketsService } from './tickets.service';
import type { Ticket } from './tickets.service';

/**
 * Controller chịu trách nhiệm tiếp nhận HTTP request tại tiền tố route `/tickets`
 * và chuyển tiếp xử lý xuống `TicketsService`.
 *
 * Nguyên tắc tách lớp (Separation of Concerns):
 * - Controller chỉ lo giao tiếp HTTP: định tuyến (`@Post`, `@Get`), trích xuất tham số
 *   (`@Body`, `@Param`) và trả dữ liệu/mã trạng thái HTTP.
 * - Controller KHÔNG truy cập trực tiếp `Map` hay chứa logic lưu trữ/nghiệp vụ;
 *   mọi thao tác dữ liệu đều ủy quyền cho `TicketsService`.
 */
@Controller('tickets')
export class TicketsController {
  // Constructor Injection: NestJS tự động cấp thực thể TicketsService đã đăng ký trong TicketsModule.
  constructor(private readonly ticketsService: TicketsService) {}

  /**
   * POST /tickets
   * Trích xuất trường `title` từ JSON request body bằng `@Body('title')`.
   * NestJS mặc định trả HTTP 201 Created cho method `@Post()`.
   */
  @Post()
  create(@Body('title') title: string): Ticket {
    return this.ticketsService.create(title);
  }

  /**
   * GET /tickets/:id
   * Trích xuất tham số động `:id` từ URL bằng `@Param('id')`.
   * Trả HTTP 200 OK nếu tìm thấy, hoặc HTTP 404 Not Found nếu service ném `NotFoundException`.
   */
  @Get(':id')
  find(@Param('id') id: string): Ticket {
    return this.ticketsService.find(id);
  }
}
