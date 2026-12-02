import { createWriteStream } from 'node:fs';
import { open } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pipeline } from 'node:stream/promises';
import { fileURLToPath } from 'node:url';

export async function copyFileStream(sourcePath, outputPath) {
  if (!sourcePath || !outputPath) {
    throw new Error(
      'Thiếu đường dẫn nguồn hoặc đích. Cách dùng: node node-labs/stream-copy.mjs <nguồn> <đích>'
    );
  }

  // Mở tệp nguồn trước để nếu nguồn thiếu thì không tạo tệp đích rỗng.
  const sourceHandle = await open(sourcePath, 'r');
  let readStream;
  try {
    const stats = await sourceHandle.stat();
    if (stats.isDirectory()) {
      throw Object.assign(
        new Error(`EISDIR: illegal operation on a directory, open '${sourcePath}'`),
        { code: 'EISDIR' }
      );
    }
    readStream = sourceHandle.createReadStream();
  } catch (error) {
    await sourceHandle.close();
    throw error;
  }

  let writeStream;
  try {
    // Cờ 'wx' bảo vệ tệp đích đã tồn tại (báo EEXIST thay vì ghi đè).
    writeStream = createWriteStream(outputPath, { flags: 'wx' });
  } catch (error) {
    readStream.destroy();
    throw error;
  }

  // pipeline truyền lỗi, đóng sạch cả hai stream khi thất bại và xử lý backpressure.
  await pipeline(readStream, writeStream);
}

const isDirectRun =
  Boolean(process.argv[1]) && resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isDirectRun) {
  const [sourcePath, outputPath] = process.argv.slice(2);
  try {
    await copyFileStream(sourcePath, outputPath);
  } catch (error) {
    console.error(`Lỗi sao chép tệp: ${error.message}`);
    process.exitCode = 1;
  }
}
