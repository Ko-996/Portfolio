import { test, expect } from '@playwright/test';

test('Shows the main content of the portfolio', async ({ page }) => {
  await page.goto('/');

  await expect(page).toHaveTitle('Portfolio - Kevin Ovalle');
  await expect(
    page.getByRole('heading', { name: 'Hi, I am Kevin Ovalle' })
  ).toBeVisible();
});

test('Navigation to projects', async ({ page }) => {
  await page.goto('/');

  await page.getByRole('navigation')
    .getByRole('link', { name: 'Projects' })
    .click();

  await expect(page).toHaveURL(/#projects$/);
  await expect(
    page.getByRole('heading', { name: 'Projects' })
  ).toBeVisible();
});

test('Link to DMM project', async ({ page }) => {
  await page.goto('/');

  await page.getByRole('link', { name: 'See more' }).click();

  await expect(page).toHaveURL(/\/dmm\.html$/);
  await expect(
    page.getByRole('heading', { name: 'Social Program Management System' })
  ).toBeVisible();
});