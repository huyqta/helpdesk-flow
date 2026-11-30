import assert from 'node:assert/strict';

const nextByStatus = new Map([['OPEN', 'IN_PROGRESS'], ['IN_PROGRESS', 'RESOLVED']]);
export function transitionStatus(current, next) {
  // RESOLVED không có cạnh đi ra trong luồng hiện tại.
  if (nextByStatus.get(current) !== next || next === undefined) {
    throw new RangeError('Chuyển trạng thái không hợp lệ');
  }
  return next;
}

assert.equal(transitionStatus('OPEN', 'IN_PROGRESS'), 'IN_PROGRESS');
assert.equal(transitionStatus('IN_PROGRESS', 'RESOLVED'), 'RESOLVED');
assert.throws(() => transitionStatus('OPEN', 'RESOLVED'), RangeError);
assert.throws(() => transitionStatus('RESOLVED', 'OPEN'), RangeError);
console.log('4 kiểm tra trạng thái đạt');
