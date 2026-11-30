import { createServer } from 'node:http';

function sendJson(response, status, body) {
  // Trình duyệt và công cụ kiểm thử cần biết cách giải mã phần thân.
  response.writeHead(status, { 'content-type': 'application/json; charset=utf-8' });
  response.end(JSON.stringify(body));
}

export function createApp() {
  return createServer((request, response) => {
    const { pathname } = new URL(request.url, 'http://localhost');

    if (pathname !== '/health') {
      sendJson(response, 404, { error: 'not_found' });
      return;
    }

    if (request.method !== 'GET') {
      response.setHeader('allow', 'GET');
      sendJson(response, 405, { error: 'method_not_allowed' });
      return;
    }

    sendJson(response, 200, { status: 'ok' });
  });
}
