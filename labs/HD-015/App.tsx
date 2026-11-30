import { useState, type FormEvent } from 'react';
import { BrowserRouter, Link, Route, Routes, useSearchParams } from 'react-router-dom';

function TicketList() {
  const [search, setSearch] = useSearchParams();
  const status = search.get('status') ?? '';
  return <main>
    <h1>Phiếu hỗ trợ</h1>
    <label>Trạng thái <select value={status} onChange={event =>
      setSearch(event.target.value ? { status: event.target.value } : {})}>
      <option value="">Tất cả</option><option>OPEN</option><option>RESOLVED</option>
    </select></label>
    <p>Đang lọc: {status || 'Tất cả'}</p>
    <Link to="/tickets/new">Tạo phiếu</Link>
  </main>;
}

function TicketForm() {
  const [title, setTitle] = useState('');
  const [message, setMessage] = useState('');
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage(title.trim().length < 3 ? 'Nhập ít nhất 3 ký tự' : 'Phiếu mẫu đã được ghi nhận');
  }
  return <main>
    <form onSubmit={submit}>
      <label>Tiêu đề <input value={title} onChange={event => setTitle(event.target.value)} /></label>
      <button>Gửi phiếu</button>
    </form>
    <p role="status">{message}</p>
  </main>;
}

export default function App() {
  return <BrowserRouter><Routes>
    <Route path="/" element={<TicketList />} />
    <Route path="/tickets" element={<TicketList />} />
    <Route path="/tickets/new" element={<TicketForm />} />
  </Routes></BrowserRouter>;
}
