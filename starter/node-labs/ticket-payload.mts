import { randomUUID } from 'node:crypto';

export type TicketStatus = 'OPEN';

export type Ticket = {
  id: string;
  title: string;
  status: TicketStatus;
};

export const MAX_TICKET_BODY_BYTES = 16 * 1024;

export type ReadBodyResult =
  | { ok: true; payload: unknown }
  | { ok: false; status: 400 | 413; error: 'too_large' | 'invalid_json' };

export type ValidateTicketResult =
  | { ok: true; title: string }
  | { ok: false; status: 400; error: 'invalid_title' };

export async function readJsonBody(
  request: AsyncIterable<Uint8Array | string>,
  maxBytes: number = MAX_TICKET_BODY_BYTES,
): Promise<ReadBodyResult> {
  const parts: Buffer[] = [];
  let remaining = maxBytes;

  for await (const chunk of request) {
    const bytes = typeof chunk === 'string' ? Buffer.from(chunk) : Buffer.from(chunk);
    remaining -= bytes.length;
    // Tiếp tục đọc hết stream nhưng không lưu thêm sau khi vượt ngưỡng.
    if (remaining >= 0) {
      parts.push(bytes);
    }
  }

  if (remaining < 0) {
    return { ok: false, status: 413, error: 'too_large' };
  }

  try {
    const payload: unknown = JSON.parse(Buffer.concat(parts).toString('utf8'));
    return { ok: true, payload };
  } catch {
    return { ok: false, status: 400, error: 'invalid_json' };
  }
}

export function validateTicketPayload(payload: unknown): ValidateTicketResult {
  if (
    !payload ||
    typeof payload !== 'object' ||
    !('title' in payload) ||
    typeof payload.title !== 'string' ||
    !payload.title.trim()
  ) {
    return { ok: false, status: 400, error: 'invalid_title' };
  }

  return { ok: true, title: payload.title.trim() };
}

export function createTicket(title: string): Ticket {
  return {
    id: randomUUID(),
    title,
    status: 'OPEN',
  };
}
