# HD-003 — Tóm tắt khảo sát event loop và sao chép tệp dạng stream

- **Ngày kiểm chứng:** 2026-12-01
- **Hệ điều hành / Shell:** macOS (`Darwin 25.6.0`, `arm64`) · `zsh`
- **Phiên bản công cụ:** Node.js `v24.22.0`, npm `11.19.1`, Git `2.47.0`
- **Base Commit:** `4227875`
- **Nhật ký thô:** [checkpoint.log](checkpoint.log)
- **Mã bàn giao:** [stream-copy.mjs](../../starter/node-labs/stream-copy.mjs) · [stream-copy.test.mjs](../../starter/node-labs/stream-copy.test.mjs)

## 1. Kết quả checkpoint & tích hợp

- `node starter/node-labs/event-loop.mjs`: in đúng thứ tự **A → B → C → D** (exit `0`).
- `labs/HD-003.mjs`: sao chép tệp mẫu giống hệt (`cmp` exit `0`), chạy lại vào cùng tệp đích báo `EEXIST` và thoát `1`.
- `starter/node-labs/stream-copy.mjs`:
  - Mở tệp nguồn trước (`open(sourcePath, 'r')`) rồi đẩy qua `pipeline(readStream, createWriteStream(outputPath, { flags: 'wx' }))`.
  - Sao chép tệp `sample.txt` 100.000 dòng (`ticket\n`, ~684 KiB): `cmp` thoát `0`, trùng khớp SHA-256 (`c3f9bf19fdd195c8c8de2626528834f025c3cada3177ce4d18f9935b495379f5`).
  - Lỗi đích đã tồn tại (`EEXIST`): thoát `1`, giữ nguyên tệp đích.
  - Lỗi nguồn không tồn tại (`ENOENT`): thoát `1`, **không tạo tệp đích rỗng**.
  - Thiếu đối số CLI: in thông báo rõ ràng, thoát `1`.
- `npm --prefix starter test`: **7/7 test pass** (3 test HTTP cũ + 4 test mới cho `stream-copy.mjs`).

## 2. Giải thích thứ tự Event Loop và độ trễ timer

### Thứ tự in `A → B → C → D`
1. `A` và `B` là mã đồng bộ nên chạy trực tiếp trên **Call Stack**.
2. `Promise.resolve().then(...)` đưa callback `C` vào **Microtask Queue**, chạy ngay sau khi Call Stack trống (trước khi Event Loop bước sang pha kế tiếp).
3. `setTimeout(..., 0)` đưa callback `D` vào pha **Timers** (Macrotask Queue), nên chỉ chạy sau khi Microtask Queue đã xả hết.

### Thực nghiệm chặn Event Loop ~200 ms

| Kịch bản | Thời điểm Promise `C` | Thời điểm Timer `D` (`0 ms`) | Ghi chú |
| --- | ---: | ---: | --- |
| Baseline (không chặn) | `1.97 ms` | `3.29 ms` | Timer chạy gần như tức thì. |
| Có vòng lặp CPU ~200 ms | `202.12 ms` | `202.29 ms` | Timer bị trễ thêm ~199 ms. |

**Vì sao timer bị trễ khi chạy tác vụ đồng bộ?**
JavaScript trong Node.js chạy trên một luồng chính duy nhất (**single-threaded main loop**). Khi một vòng lặp đồng bộ chiếm CPU 200 ms trên Call Stack, Event Loop bị giữ lại, không thể xả Microtask Queue cũng như không thể chuyển sang pha Timers để gọi callback `setTimeout(..., 0)`. Vì vậy mọi timer và request I/O đang chờ đều phải đợi cho tới khi tác vụ đồng bộ kết thúc hoàn toàn. (Bản sao thử nghiệm đã được xóa sau khi đo để giữ sạch `starter/node-labs/event-loop.mjs`.)

## 3. Giải thích Backpressure và so sánh bộ nhớ 10 MB

### Backpressure là gì?
Khi đọc tệp (hoặc mạng) nhanh hơn tốc độ ghi ra đích, dữ liệu chưa kịp ghi sẽ tích tụ trong bộ nhớ đệm nội bộ (`highWaterMark`). **Backpressure** là cơ chế phản hồi ngược: khi bộ đệm của `Writable` đầy, `write()` trả về `false`, `pipeline()` sẽ tự động tạm dừng (`pause`) `Readable` cho đến khi `Writable` xả xong và phát sự kiện `drain`, rồi mới tiếp tục đọc. Nhờ đó mức dùng bộ nhớ luôn được khống chế ổn định.

### So sánh sao chép tệp 10 MiB (`readFile` vs `stream-copy`)

| Phương pháp | Thời gian | `arrayBuffers` trước | `arrayBuffers` đỉnh | Tăng `arrayBuffers` | `cmp` |
| --- | ---: | ---: | ---: | ---: | --- |
| `readFile` + `writeFile` | `9.22 ms` | `0.13 MiB` | `10.13 MiB` | `+10.00 MiB` | `0` |
| `stream-copy` (`pipeline`) | `15.93 ms` | `0.13 MiB` | `4.51 MiB` | `+4.38 MiB` | `0` |

- `readFile` nạp trọn 100% kích thước tệp vào `Buffer` (`O(kích thước tệp)`), nên tệp càng lớn RAM tăng tuyến tính và dễ gây tràn bộ nhớ (OOM) khi có nhiều request đồng thời.
- `stream-copy` chỉ giữ từng khối nhỏ trong bộ nhớ đệm theo cơ chế backpressure (`arrayBuffers` chỉ tăng khoảng `4.38 MiB` và không tăng tuyến tính theo kích thước tệp lên hàng trăm MB/GB).

### Tự giải thích (Bài tự làm)
**Khi nào stream giúp giảm bộ nhớ nhưng vẫn không giải quyết được tác vụ nặng CPU?**
Stream giảm RAM bằng cách chia dữ liệu lớn thành từng chunk nhỏ (ví dụ tải tệp đính kèm, export CSV, proxy HTTP). Tuy nhiên, nếu mỗi chunk vẫn phải chạy thuật toán nặng CPU đồng bộ ngay trên luồng JavaScript chính (như nén/mã hóa đồng bộ, băm mật khẩu nặng, parse/tính toán phức tạp), các bước xử lý đó vẫn chặn Call Stack và làm trễ Event Loop giống như vòng lặp 200 ms ở trên. Để không chặn máy chủ với tác vụ CPU-bound, cần đẩy sang `Worker Threads`, `libuv` threadpool (các API async như `crypto.scrypt`, `zlib` bất đồng bộ) hoặc tách ra job nền / tiến trình riêng.

## 4. Tiêu chí bàn giao HD-003

- [x] Tệp sao chép giống tệp nguồn (`cmp` exit `0`, khớp SHA-256). Gọi với đầu vào thiếu / nguồn sai / đích tồn tại trả mã khác `0`.
- [x] Giải thích backpressure và vì sao timer bị trễ khi chạy tác vụ đồng bộ.
- [x] Lưu đầy đủ bằng chứng, log đo thời gian và bộ nhớ tại `evidence/HD-003/`.
