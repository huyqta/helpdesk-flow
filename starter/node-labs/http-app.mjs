import { createServer } from 'node:http';
import {
  createTicket,
  readJsonBody,
  validateTicketPayload,
} from './ticket-payload.mts';

function sendJson(response, status, body) {
  // Trình duyệt và công cụ kiểm thử cần biết cách giải mã phần thân.
  response.writeHead(status, { 'content-type': 'application/json; charset=utf-8' });
  response.end(JSON.stringify(body));
}

function sendMethodNotAllowed(response, allow) {
  response.setHeader('allow', allow);
  sendJson(response, 405, { error: 'method_not_allowed' });
}

export function createApp() {
  const tickets = new Map();

  return createServer(async (request, response) => {
    const { pathname } = new URL(request.url ?? '/', 'http://localhost');

    if (pathname === '/health') {
      if (request.method !== 'GET') {
        sendMethodNotAllowed(response, 'GET');
        return;
      }
      sendJson(response, 200, { status: 'ok' });
      return;
    }

    if (pathname === '/tickets') {
      if (request.method === 'GET') {
        sendJson(response, 200, Array.from(tickets.values()));
        return;
      }

      if (request.method !== 'POST') {
        sendMethodNotAllowed(response, 'GET, POST');
        return;
      }

      const bodyResult = await readJsonBody(request);
      if (!bodyResult.ok) {
        sendJson(response, bodyResult.status, { error: bodyResult.error });
        return;
      }

      const validation = validateTicketPayload(bodyResult.payload);
      if (!validation.ok) {
        sendJson(response, validation.status, { error: validation.error });
        return;
      }

      const ticket = createTicket(validation.title);
      tickets.set(ticket.id, ticket);
      response.setHeader('location', `/tickets/${ticket.id}`);
      sendJson(response, 201, ticket);
      return;
    }

    if (pathname.startsWith('/tickets/')) {
      const id = pathname.slice('/tickets/'.length);
      if (!id || id.includes('/')) {
        sendJson(response, 404, { error: 'not_found' });
        return;
      }
      if (request.method !== 'GET') {
        sendMethodNotAllowed(response, 'GET');
        return;
      }
      const ticket = tickets.get(id);
      if (!ticket) {
        sendJson(response, 404, { error: 'not_found' });
        return;
      }
      sendJson(response, 200, ticket);
      return;
    }

    sendJson(response, 404, { error: 'not_found' });
  });
}
