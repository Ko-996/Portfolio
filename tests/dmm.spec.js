import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
    await page.goto('/dmm.html');
});

test('Show title and the first slide', async ({ page }) => {
    await expect(page).toHaveTitle('Social Program Management System');
    await expect(page.getByRole('heading', { name: 'Social Program Management System' })).toBeVisible();

    const slides = page.locator('.dmm-carousel-slide');
    await expect(slides).toHaveCount(3);
    await expect(slides.nth(0)).toHaveAttribute('aria-hidden', 'false');
    await expect(page.locator('.dmm-carousel-caption')).toHaveText('Beneficiary records and dashboard overview');
});

test('Next and previous buttons to change the slides', async ({ page }) => {
    await page.getByRole('button', { name: 'Pause automatic slide rotation'}).click();

    const slides = page.locator('.dmm-carousel-slide');

    await page.getByRole('button', { name: 'Next screenshot' }).click();
    await expect(slides.nth(1)).toHaveAttribute('aria-hidden', 'false');
    await expect(page.locator('.dmm-carousel-caption')).toHaveText('Projects overview');

    await page.getByRole('button', { name: 'Previous screenshot' }).click();
    await expect(slides.nth(0)).toHaveAttribute('aria-hidden', 'false');

    await page.getByRole('button', { name: 'Previous screenshot' }).click();
    await expect(slides.nth(2)).toHaveAttribute('aria-hidden', 'false');
    await expect(page.locator('.dmm-carousel-caption')).toHaveText('Beneficiary details and reporting');
});

test('Indicators to select a specific slide', async ({ page }) => {
    await page.getByRole('button', { name: 'Pause automatic slide rotation' }).click();

    const indicators = page.locator('.dmm-carousel-indicator');
    await expect(indicators).toHaveCount(3);

    await indicators.nth(2).click();

    await expect(page.locator('.dmm-carousel-slide').nth(2)).toHaveAttribute('aria-hidden', 'false');
    await expect(indicators.nth(2)).toHaveAttribute('aria-current', 'true');
});

test('Button to pause and resume the rotation of the carousel', async ({ page }) => {
    const pauseButton = page.getByRole('button', {name: 'Pause automatic slide rotation'});
    
    await pauseButton.click();

    const resumeButton = page.getByRole('button', { name: 'Resume automatic slide rotation'});
    await expect(resumeButton).toHaveAttribute('aria-pressed', 'true');

    await resumeButton.click();

    await expect(page.getByRole('button', { name: 'Pause automatic slide rotation'})).toHaveAttribute('aria-pressed', 'false')

});