import { NotFoundException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { TicketsController } from './tickets.controller';
import { TicketsService } from './tickets.service';

/**
 * Unit test cho `TicketsController`.
 * Cung cấp `TicketsService` trong `providers` để Nest DI container tiêm được vào controller.
 */
describe('TicketsController', () => {
  let controller: TicketsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [TicketsController],
      providers: [TicketsService],
    }).compile();

    controller = module.get<TicketsController>(TicketsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('tạo phiếu qua POST và đọc lại qua GET theo id', () => {
    const created = controller.create('Mất kết nối VPN');
    expect(created.title).toBe('Mất kết nối VPN');
    expect(created.status).toBe('OPEN');

    const found = controller.find(created.id);
    expect(found).toEqual(created);
  });

  it('trả về NotFoundException khi gọi GET với id không tồn tại', () => {
    expect(() => controller.find('non-existent-id')).toThrow(NotFoundException);
  });
});
