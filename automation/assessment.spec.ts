
import { test, expect } from '@playwright/test';

test('WEB-001 - Verify homepage loads successfully', async ({ page }) => {
  const response = await page.goto(
    'https://automationintesting.online/',
    { waitUntil: 'domcontentloaded', timeout: 60000 }
  );

  expect(response?.status()).toBe(200);

  await expect(page.locator('body')).toBeVisible();
  await expect(page.locator('h1').first()).toBeVisible();
});


test('WEB-002 - Verify room images are displayed', async ({ page }) => {
  await page.goto('https://automationintesting.online/', {
    waitUntil: 'domcontentloaded',
  });

  const roomImages = page.locator('img[src*="/images/room"]');

  await expect(roomImages).toHaveCount(3);

  for (let i = 0; i < 3; i++) {
    await expect(roomImages.nth(i)).toBeVisible();
  }
});
test('WEB-003 - Verify room prices are displayed', async ({ page }) => {
  await page.goto('https://automationintesting.online/', {
    waitUntil: 'domcontentloaded'
  });

  await expect(page.getByText('£100', { exact: false }).first()).toBeVisible();
  await expect(page.getByText('£150', { exact: false }).first()).toBeVisible();
  await expect(page.getByText('£225', { exact: false }).first()).toBeVisible();
});



test('WEB-004 - Verify navigation links', async ({ page }) => {
  await page.goto('https://automationintesting.online/', {
    waitUntil: 'domcontentloaded'
  });

  const navigation = page.locator('#navbarNav');

  await expect(navigation.getByRole('link', { name: 'Rooms' })).toBeVisible();
  await expect(navigation.getByRole('link', { name: 'Booking' })).toBeVisible();
  await expect(navigation.getByRole('link', { name: 'Amenities' })).toBeVisible();
  await expect(navigation.getByRole('link', { name: 'Location' })).toBeVisible();
  await expect(navigation.getByRole('link', { name: 'Contact' })).toBeVisible();
});


test('WEB-005 - Verify booking form is displayed', async ({ page }) => {
  await page.goto('https://automationintesting.online/', {
    waitUntil: 'domcontentloaded',
  });

  await expect(
    page.getByRole('heading', { name: 'Check Availability & Book Your Stay' })
  ).toBeVisible();

  await expect(page.getByText('Check In', { exact: true })).toBeVisible();
  await expect(page.getByText('Check Out', { exact: true })).toBeVisible();

  await expect(
    page.getByRole('button', { name: 'Check Availability' })
  ).toBeVisible();
});


test('WEB-006 - Verify validation when dates are not selected', async ({ page }) => {
  await page.goto('https://automationintesting.online/', {
    waitUntil: 'domcontentloaded',
  });

  await page.getByRole('button', { name: 'Check Availability' }).click();

  await expect(page.getByText('Please enter a valid check-in date.', { exact: false })).toBeVisible();
});