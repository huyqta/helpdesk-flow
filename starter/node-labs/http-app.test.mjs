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

test('GET /tickets trả về danh sách rỗng khi chưa có phiếu', async context => {
  const base = await startApp(context);
  const response = await fetch(`${base}/tickets`);
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), []);
});

test('POST /tickets hợp lệ trả về 201 kèm Location và truy xuất được qua GET', async context => {
  const base = await startApp(context);
  const createRes = await fetch(`${base}/tickets`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ title: '  Lỗi máy in  ' }),
  });

  assert.equal(createRes.status, 201);
  const created = await createRes.json();
  assert.match(created.id, /^[0-9a-f-]{36}$/i);
  assert.equal(created.title, 'Lỗi máy in');
  assert.equal(created.status, 'OPEN');
  assert.equal(createRes.headers.get('location'), `/tickets/${created.id}`);

  const getRes = await fetch(`${base}/tickets/${created.id}`);
  assert.equal(getRes.status, 200);
  assert.deepEqual(await getRes.json(), created);

  const listRes = await fetch(`${base}/tickets`);
  assert.equal(listRes.status, 200);
  assert.deepEqual(await listRes.json(), [created]);
});

test('POST /tickets với title rỗng trả về 400', async context => {
  const base = await startApp(context);
  const response = await fetch(`${base}/tickets`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ title: '   ' }),
  });

  assert.equal(response.status, 400);
  assert.deepEqual(await response.json(), { error: 'invalid_title' });
});

test('POST /tickets với JSON hỏng trả về 400', async context => {
  const base = await startApp(context);
  const response = await fetch(`${base}/tickets`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: '{invalid-json',
  });

  assert.equal(response.status, 400);
  assert.deepEqual(await response.json(), { error: 'invalid_json' });
});

test('POST /tickets vượt quá 16 KiB trả về 413', async context => {
  const base = await startApp(context);
  const response = await fetch(`${base}/tickets`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ title: 'x'.repeat(20000) }),
  });

  assert.equal(response.status, 413);
  assert.deepEqual(await response.json(), { error: 'too_large' });
});

test('GET /tickets/:id không tồn tại trả về 404', async context => {
  const base = await startApp(context);
  const response = await fetch(`${base}/tickets/khong-ton-tai`);
  assert.equal(response.status, 404);
  assert.deepEqual(await response.json(), { error: 'not_found' });
});
