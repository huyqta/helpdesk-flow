import { Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'node:crypto';

/**
 * Kiểu dữ liệu đại diện cho một phiếu hỗ trợ (Ticket) ở giai đoạn in-memory (dữ liệu giả).
 * Ở các bài sau (HD-009+), cấu trúc này sẽ được ánh xạ xuống bảng PostgreSQL.
 */
export type Ticket = {
  id: string;
  title: string;
  status: 'OPEN';
};

/**
 * Service chứa quy tắc nghiệp vụ và trạng thái lưu trữ của phiếu hỗ trợ.
 * - `@Injectable()` đánh dấu class này là một Provider để hệ thống Dependency Injection (DI)
 *   của NestJS có thể quản lý vòng đời (mặc định là Singleton trong phạm vi ứng dụng)
 *   và tiêm vào `TicketsController`.
 * - Service KHÔNG phụ thuộc vào chi tiết HTTP (req/res, header, route), nhờ vậy dễ tái sử dụng
 *   và viết unit test độc lập không cần khởi động server HTTP.
 */
@Injectable()
export class TicketsService {
  // Lưu phiếu trong bộ nhớ (RAM) bằng Map<id, Ticket>.
  // Vì TicketsService là singleton provider, Map này tồn tại xuyên suốt vòng đời tiến trình Nest.
  private readonly tickets = new Map<string, Ticket>();

  /**
   * Tạo mới một phiếu hỗ trợ với định danh UUID ngẫu nhiên và trạng thái mặc định 'OPEN'.
   */
  create(title: string): Ticket {
    const ticket: Ticket = {
      id: randomUUID(),
      title,
      status: 'OPEN',
    };
    this.tickets.set(ticket.id, ticket);
    return ticket;
  }

  /**
   * Tìm phiếu theo `id`.
   * Nếu không tồn tại, ném `NotFoundException` — NestJS Exceptions Layer sẽ tự động bắt
   * và chuyển thành HTTP 404 Not Found với JSON chuẩn.
   */
  find(id: string): Ticket {
    const ticket = this.tickets.get(id);
    if (!ticket) {
      throw new NotFoundException('Không thấy phiếu');
    }
    return ticket;
  }
}
