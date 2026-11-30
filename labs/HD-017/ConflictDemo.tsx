import { useState } from 'react';

type Ticket = { version: number; status: string };
let stored: Ticket = { version: 0, status: 'OPEN' };

function TicketPanel({ name }: { name: string }) {
  const [ticket, setTicket] = useState(stored);
  const [message, setMessage] = useState('');
  function advance() {
    // Mô phỏng 409 từ máy chủ khi ảnh chụp dữ liệu phía client đã cũ.
    if (stored.version !== ticket.version) {
      setTicket(stored);
      setMessage('Xung đột, đã tải dữ liệu mới');
      return;
    }
    if (stored.status === 'RESOLVED') return;
    stored = { version: stored.version + 1, status: stored.status === 'OPEN' ? 'IN_PROGRESS' : 'RESOLVED' };
    setTicket(stored);
    setMessage('Đã cập nhật');
  }
  return <section aria-label={name}>
    <h2>{name}</h2>
    <p>{ticket.status} · phiên bản {ticket.version}</p>
    <button onClick={advance}>Chuyển trạng thái</button>
    <p role="status">{message}</p>
  </section>;
}

export default function ConflictDemo() {
  return <main><h1>Xử lý đồng thời</h1><TicketPanel name="Cửa A" /><TicketPanel name="Cửa B" /></main>;
}
