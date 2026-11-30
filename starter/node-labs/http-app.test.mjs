import assert from 'node:assert/strict';
import { once } from 'node:events';
import { test } from 'node:test';
import { createApp } from './http-app.mjs';

async function startApp(context) {
  // Hệ điều hành cấp một cổng trống, tránh đụng máy chủ đang chạy.
  const server = createApp().listen(0, '127.0.0.1');
  await once(server, 'listening');
  context.after(() => new Promise((resolve, reject) => {
    server.close(error => error ? reject(error) : resolve());
  }));
  return `http://127.0.0.1:${server.address().port}`;
}

test('GET /health trả về JSON và mã 200', async context => {
  const base = await startApp(context);
  const response = await fetch(`${base}/health`);
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { status: 'ok' });
});

test('Đường dẫn chưa hỗ trợ trả về mã 404', async context => {
  const base = await startApp(context);
  const response = await fetch(`${base}/missing`);
  assert.equal(response.status, 404);
  assert.deepEqual(await response.json(), { error: 'not_found' });
});

test('Sai phương thức trả về mã 405 và header Allow', async context => {
  const base = await startApp(context);
  const response = await fetch(`${base}/health`, { method: 'POST' });
  assert.equal(response.status, 405);
  assert.equal(response.headers.get('allow'), 'GET');
  assert.deepEqual(await response.json(), { error: 'method_not_allowed' });
});
