import { open } from 'node:fs/promises';
import { createWriteStream } from 'node:fs';
import { pipeline } from 'node:stream/promises';

const [sourcePath, outputPath] = process.argv.slice(2);
try {
  if (!sourcePath || !outputPath) throw new Error('Cần đường dẫn nguồn và đích');
  // Mở nguồn trước để nguồn thiếu không làm xuất hiện tệp đích.
  const source = await open(sourcePath, 'r');
  // pipeline truyền lỗi và điều tiết tốc độ theo đầu ghi. wx giữ tệp đã tồn tại.
  await pipeline(source.createReadStream(), createWriteStream(outputPath, { flags: 'wx' }));
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
