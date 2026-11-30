import assert from 'node:assert/strict';

// Kết quả này là phạm vi truy vấn SQL. Giá trị ownerId luôn đi qua tham số $1.
export function ticketScope(user) {
  if (user?.role === 'STAFF') return { predicate: 'TRUE', values: [] };
  if (user?.role === 'REQUESTER' && user.id) return { predicate: 'owner_id = $1', values: [user.id] };
  throw new Error('Yêu cầu phiên hợp lệ');
}
assert.deepEqual(ticketScope({ role: 'REQUESTER', id: 'A' }), { predicate: 'owner_id = $1', values: ['A'] });
assert.deepEqual(ticketScope({ role: 'STAFF', id: 'B' }), { predicate: 'TRUE', values: [] });
assert.throws(() => ticketScope(null));
assert.throws(() => ticketScope({ role: 'UNKNOWN' }));
console.log('4 phạm vi quyền đạt');
