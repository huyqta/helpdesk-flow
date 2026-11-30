CREATE OR REPLACE FUNCTION advance_ticket(target uuid, actor uuid, expected integer, next_status text)
RETURNS integer
LANGUAGE sql
AS $$
  WITH changed AS (
    UPDATE tickets
       SET status = next_status, version = version + 1
     WHERE id = target AND assigned_to = actor AND version = expected
       AND ((status = 'OPEN' AND next_status = 'IN_PROGRESS')
         OR (status = 'IN_PROGRESS' AND next_status = 'RESOLVED'))
    RETURNING id, version
  ), event AS (
    INSERT INTO ticket_events(ticket_id, actor_id, action)
    SELECT id, actor, next_status FROM changed
    RETURNING ticket_id
  )
  -- Câu lệnh trả NULL khi thiếu dòng đổi trạng thái, và hủy toàn bộ nếu ghi event lỗi.
  SELECT changed.version FROM changed JOIN event ON event.ticket_id = changed.id;
$$;
