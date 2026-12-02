import { NotFoundException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { TicketsService } from './tickets.service';

/**
 * Unit test cho `TicketsService`.
 * Kiểm tra trực tiếp quy tắc nghiệp vụ và lưu trữ in-memory mà không cần khởi động HTTP server.
 */
describe('TicketsService', () => {
  let service: TicketsService;

  beforeEach(async () => {
    // Tạo TestingModule cô lập chỉ chứa TicketsService cho mỗi test case.
    const module: TestingModule = await Test.createTestingModule({
      providers: [TicketsService],
    }).compile();

    service = module.get<TicketsService>(TicketsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('tạo phiếu mới với id UUID và trạng thái OPEN, rồi tìm lại được theo id', () => {
    const created = service.create('Lỗi máy in');

    expect(created.id).toBeTruthy();
    expect(created.title).toBe('Lỗi máy in');
    expect(created.status).toBe('OPEN');

    const found = service.find(created.id);
    expect(found).toEqual(created);
  });

  it('ném NotFoundException khi tìm id không tồn tại', () => {
    expect(() => service.find('unknown')).toThrow(NotFoundException);
  });
});
