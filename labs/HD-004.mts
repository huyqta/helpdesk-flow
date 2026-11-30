import { createServer } from 'node:http';
import { randomUUID } from 'node:crypto';

type Ticket = { id: string; title: string; status: 'OPEN' };
const tickets = new Map<string, Ticket>();

createServer(async (request, response) => {
  const path = new URL(request.url ?? '/', 'http://localhost').pathname;
  const send = (code: number, data: unknown) => {
    response.writeHead(code, { 'content-type': 'application/json' });
    response.end(JSON.stringify(data));
  };
  if (request.method === 'GET' && path === '/health') return send(200, { status: 'ok' });
  if (request.method === 'GET' && path.startsWith('/tickets/')) {
    const ticket = tickets.get(path.slice('/tickets/'.length));
    return ticket ? send(200, ticket) : send(404, { error: 'not_found' });
  }
  if (request.method !== 'POST' || path !== '/tickets') return send(404, { error: 'not_found' });

  const parts: Buffer[] = [];
  let remaining = 16 * 1024;
  try {
    for await (const chunk of request) {
      const bytes = Buffer.from(chunk);
      remaining -= bytes.length;
      // Tiếp tục đọc thân đến hết nhưng không lưu thêm sau khi vượt ngưỡng.
      if (remaining >= 0) parts.push(bytes);
    }
    if (remaining < 0) return send(413, { error: 'too_large' });
    const payload: unknown = JSON.parse(Buffer.concat(parts).toString('utf8'));
    if (!payload || typeof payload !== 'object' || !('title' in payload) ||
        typeof payload.title !== 'string' || !payload.title.trim()) {
      return send(400, { error: 'invalid_title' });
    }
    const ticket: Ticket = { id: randomUUID(), title: payload.title.trim(), status: 'OPEN' };
    tickets.set(ticket.id, ticket);
    response.setHeader('location', '/tickets/' + ticket.id);
    return send(201, ticket);
  } catch {
    return send(400, { error: 'invalid_json' });
  }
}).listen(Number(process.env.PORT ?? 3000), '127.0.0.1');
