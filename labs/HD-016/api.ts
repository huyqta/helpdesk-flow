export class ApiError extends Error {
  readonly status: number;

  constructor(status: number) {
    super('Yêu cầu thất bại với mã ' + status);
    this.status = status;
  }
}

export async function apiFetch<T>(path: string, options: RequestInit = {}): Promise<T> {
  const root = import.meta.env.VITE_API_BASE_URL ?? '/api';
  const response = await fetch(root + path, {
    ...options,
    // Trình duyệt chỉ tự đính cookie theo điều kiện domain, Secure và SameSite.
    credentials: 'include',
  });
  if (!response.ok) throw new ApiError(response.status);
  return response.json() as Promise<T>;
}
