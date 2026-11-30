import { QueryClient, QueryClientProvider, useQuery } from '@tanstack/react-query';
import { apiFetch } from './api';

const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
function Health() {
  const query = useQuery({
    queryKey: ['health'],
    // React Query truyền signal để hủy yêu cầu khi không còn cần kết quả.
    queryFn: ({ signal }) => apiFetch<{ status: string }>('/health', { signal }),
  });
  if (query.isPending) return <p role="status">Đang tải</p>;
  if (query.isError) return <p role="alert">{query.error.message}</p>;
  return <p role="status">Máy chủ: {query.data.status}</p>;
}

export default function App() {
  return <QueryClientProvider client={queryClient}><Health /></QueryClientProvider>;
}
