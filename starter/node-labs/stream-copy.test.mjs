import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { access, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';

const execFileAsync = promisify(execFile);
const scriptPath = fileURLToPath(new URL('./stream-copy.mjs', import.meta.url));

async function createTempDir(context) {
  const dir = await mkdtemp(join(tmpdir(), 'hd-003-test-'));
  context.after(() => rm(dir, { recursive: true, force: true }));
  return dir;
}

test('stream-copy sao chép tệp giống hệt tệp nguồn và thoát mã 0', async context => {
  const dir = await createTempDir(context);
  const src = join(dir, 'sample.txt');
  const dst = join(dir, 'copy.txt');
  const content = 'ticket\n'.repeat(1000);
  await writeFile(src, content, 'utf8');

  const { stderr } = await execFileAsync(process.execPath, [scriptPath, src, dst]);
  assert.equal(stderr, '');
  assert.equal(await readFile(dst, 'utf8'), content);
});

test('stream-copy báo lỗi và thoát mã 1 khi thiếu đối số đầu vào', async () => {
  await assert.rejects(
    execFileAsync(process.execPath, [scriptPath]),
    error => error.code === 1 && /Thiếu đường dẫn nguồn hoặc đích/.test(error.stderr)
  );
});

test('stream-copy báo ENOENT, thoát mã 1 và không tạo tệp đích khi nguồn không tồn tại', async context => {
  const dir = await createTempDir(context);
  const missingSrc = join(dir, 'missing.txt');
  const dst = join(dir, 'new-target.txt');

  await assert.rejects(
    execFileAsync(process.execPath, [scriptPath, missingSrc, dst]),
    error => error.code === 1 && /ENOENT/.test(error.stderr)
  );

  await assert.rejects(access(dst), { code: 'ENOENT' });
});

test('stream-copy báo EEXIST và giữ nguyên tệp đích khi đích đã tồn tại', async context => {
  const dir = await createTempDir(context);
  const src = join(dir, 'source.txt');
  const dst = join(dir, 'existing.txt');
  await writeFile(src, 'new-content\n', 'utf8');
  await writeFile(dst, 'original-content\n', 'utf8');

  await assert.rejects(
    execFileAsync(process.execPath, [scriptPath, src, dst]),
    error => error.code === 1 && /EEXIST/.test(error.stderr)
  );

  assert.equal(await readFile(dst, 'utf8'), 'original-content\n');
});
