console.log('A: bắt đầu chạy mã đồng bộ');

setTimeout(() => console.log('D: callback của timer'), 0);

Promise.resolve().then(() => {
  // Phản ứng Promise chờ mã đồng bộ kết thúc và chạy trước timer.
  console.log('C: callback của Promise');
});

console.log('B: kết thúc mã đồng bộ');
