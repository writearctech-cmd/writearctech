import { test, expect } from '@playwright/test';
import { db } from './utils';

test.beforeEach(async () => {
  await db.query(`INSERT INTO rooms (name, capacity) VALUES ('Room 1', 10), ('Room 2', 5)`);
});

test.afterEach(async () => {
    await db.query('DELETE FROM rooms');
});

test('has title', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/React App/);
});

test('displays rooms', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByText('Room 1')).toBeVisible();
    await expect(page.getByText('Room 2')).toBeVisible();
});
