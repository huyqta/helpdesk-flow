import assert from 'node:assert/strict';
import { createHash, randomBytes, scryptSync, timingSafeEqual } from 'node:crypto';

export function hashPassword(password, salt = randomBytes(16).toString('hex')) {
  const hash = scryptSync(password, salt, 64, { N: 16384, r: 8, p: 1 });
  return salt + ':' + hash.toString('hex');
}
export function matchesPassword(password, stored) {
  const [salt, expected] = stored.split(':');
  if (!/^[a-f0-9]{32}$/.test(salt) || !/^[a-f0-9]{128}$/.test(expected ?? '')) return false;
  const actual = hashPassword(password, salt).split(':')[1];
  return timingSafeEqual(Buffer.from(expected, 'hex'), Buffer.from(actual, 'hex'));
}
export const sessionDigest = token => createHash('sha256').update(token).digest('hex');

const stored = hashPassword('mat-khau-gia-cho-lab');
assert(matchesPassword('mat-khau-gia-cho-lab', stored));
assert(!matchesPassword('sai', stored));
assert(!matchesPassword('sai', 'du-lieu-hong'));
const token = randomBytes(32).toString('base64url');
assert.notEqual(sessionDigest(token), token);
console.log('4 kiểm tra xác thực đạt');
