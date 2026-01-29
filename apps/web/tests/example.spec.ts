import { test, expect } from '@playwright/test';

test('should display squirtle', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByText('squirtle')).toBeVisible();
});
