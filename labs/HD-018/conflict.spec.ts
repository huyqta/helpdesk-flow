import { expect, test } from '@playwright/test';

test('cửa B phát hiện dữ liệu cũ sau khi cửa A cập nhật', async ({ page }) => {
  await page.goto('http://127.0.0.1:5173/');
  const a = page.getByRole('region', { name: 'Cửa A' });
  const b = page.getByRole('region', { name: 'Cửa B' });
  await a.getByRole('button').click();
  await expect(a.getByRole('status')).toHaveText('Đã cập nhật');
  await b.getByRole('button').click();
  // Locator đợi đúng trạng thái người dùng thấy, tránh sleep cố định.
  await expect(b.getByRole('status')).toHaveText('Xung đột, đã tải dữ liệu mới');
  await expect(b.getByText('IN_PROGRESS · phiên bản 1')).toBeVisible();
});
