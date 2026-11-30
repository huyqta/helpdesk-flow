import { Body, Controller, Get, Injectable, Module, NotFoundException, Param, Post } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { randomUUID } from 'node:crypto';

type Ticket = { id: string; title: string; status: 'OPEN' };

@Injectable()
class TicketsService {
  // Provider singleton giữ dữ liệu trong vòng đời của tiến trình Nest.
  private readonly tickets = new Map<string, Ticket>();

  create(title: string): Ticket {
    const ticket: Ticket = { id: randomUUID(), title, status: 'OPEN' };
    this.tickets.set(ticket.id, ticket);
    return ticket;
  }

  find(id: string): Ticket {
    const ticket = this.tickets.get(id);
    if (!ticket) throw new NotFoundException('Không thấy phiếu');
    return ticket;
  }
}

@Controller()
class TicketsController {
  constructor(private readonly tickets: TicketsService) {}

  @Get('health')
  health() {
    return { status: 'ok' };
  }

  @Post('tickets')
  create(@Body('title') title: string) {
    return this.tickets.create(title);
  }

  @Get('tickets/:id')
  find(@Param('id') id: string) {
    return this.tickets.find(id);
  }
}

@Module({ controllers: [TicketsController], providers: [TicketsService] })
export class AppModule {}

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  // Cloud Run cung cấp PORT. Local có thể tự chọn cổng.
  await app.listen(Number(process.env.PORT ?? 3000), process.env.BIND_HOST ?? '127.0.0.1');
}
void bootstrap();
