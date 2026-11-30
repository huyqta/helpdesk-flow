import assert from 'node:assert/strict';
import { test } from 'node:test';

const base = process.env.TEST_API ?? 'http://127.0.0.1:3000';
async function createTicket(body) {
  return fetch(base + '/tickets', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(body),
  });
}

test('tạo rồi đọc lại một phiếu', async () => {
  const created = await createTicket({ title: 'Lỗi màn hình' });
  assert.equal(created.status, 201);
  const ticket = await created.json();
  const found = await fetch(base + '/tickets/' + ticket.id);
  assert.equal(found.status, 200);
  assert.equal((await found.json()).title, 'Lỗi màn hình');
});

test('chặn dữ liệu ngoài hợp đồng', async () => {
  assert.equal((await createTicket({ title: 'x' })).status, 400);
  assert.equal((await createTicket({ title: 'Phiếu thử', status: 'RESOLVED' })).status, 400);
});

test('phiếu không tồn tại trả 404', async () => {
  assert.equal((await fetch(base + '/tickets/missing')).status, 404);
});
