import { createApp } from './http-app.mjs';

const port = Number(process.env.PORT ?? '3000');
// Chỉ cho phép truy cập từ chính máy học ở bài đầu.
createApp().listen(port, '127.0.0.1', () => {
  console.log(`Máy chủ đang nghe tại http://127.0.0.1:${port}`);
});
