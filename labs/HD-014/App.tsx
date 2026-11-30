import { useState } from 'react';

const tickets = [
  { id: '1', title: 'Máy in không nhận lệnh', status: 'OPEN' },
  { id: '2', title: 'Màn hình chập chờn', status: 'IN_PROGRESS' },
  { id: '3', title: 'Đổi mật khẩu thử', status: 'RESOLVED' },
];

export default function App() {
  const [status, setStatus] = useState('');
  // Danh sách dẫn xuất được tính lại từ bộ lọc hiện tại.
  const shown = status ? tickets.filter(ticket => ticket.status === status) : tickets;
  return <main>
    <h1>Phiếu hỗ trợ</h1>
    <label>Trạng thái <select value={status} onChange={event => setStatus(event.target.value)}>
      <option value="">Tất cả</option>
      <option>OPEN</option><option>IN_PROGRESS</option><option>RESOLVED</option>
    </select></label>
    {shown.length === 0 ? <p>Chưa có phiếu</p> :
      <ul>{shown.map(ticket => <li key={ticket.id}>{ticket.title} — {ticket.status}</li>)}</ul>}
  </main>;
}
