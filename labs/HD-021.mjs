import { performance } from 'node:perf_hooks';

const base = process.argv[2] ?? 'http://127.0.0.1:3000/health';
if (new URL(base).hostname !== '127.0.0.1') throw new Error('Bài đo chỉ dùng máy cục bộ');
const samples = [];
let failed = 0;
for (let batch = 0; batch < 20; batch++) {
  await Promise.all(Array.from({ length: 5 }, async () => {
    const start = performance.now();
    try {
      const reply = await fetch(base, { signal: AbortSignal.timeout(3000) });
      await reply.arrayBuffer();
      if (!reply.ok) throw new Error('Phản hồi HTTP lỗi');
      samples.push(performance.now() - start);
    } catch {
      failed++;
    }
  }));
}
samples.sort((a, b) => a - b);
const percentile = q => samples[Math.ceil(samples.length * q) - 1]?.toFixed(1) ?? null;
console.log(JSON.stringify({ passed: samples.length, failed, p50_ms: percentile(0.50), p95_ms: percentile(0.95) }));
process.exitCode = failed > 0 ? 1 : 0;
