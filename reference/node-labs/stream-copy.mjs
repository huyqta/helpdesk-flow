import { createReadStream, createWriteStream } from 'node:fs';
import { pipeline } from 'node:stream/promises';

const [sourcePath, destinationPath] = process.argv.slice(2);

try {
  if (!sourcePath || !destinationPath) {
    throw new Error('Cách dùng: node stream-copy.mjs <nguồn> <đích>');
  }
  // Mở nguồn trước; lỗi đường dẫn nguồn không tạo tệp đích.
  const source = createReadStream(sourcePath);
  await new Promise((resolve, reject) => {
    source.once('open', resolve);
    source.once('error', reject);
  });

  // pipeline điều tiết luồng đọc khi bên ghi chưa theo kịp.
  await pipeline(source, createWriteStream(destinationPath, { flags: 'wx' }));
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
