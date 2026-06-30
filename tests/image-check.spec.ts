import { test, expect } from '@playwright/test';

test('check product images', async ({ page }) => {
  await page.goto('http://localhost:3000/product');

  // Wait for the product grid to load
  const productCards = page.locator('.product-card');
  await productCards.first().waitFor();

  const images = page.locator('.product-image img');
  const count = await images.count();
  console.log(`Found ${count} images`);

  for (let i = 0; i < count; i++) {
    const src = await images.nth(i).getAttribute('src');
    console.log(`Image ${i}: ${src}`);
    const response = await page.request.get(`http://localhost:3000${src}`);
    if (response.status() !== 200) {
      console.error(`Failed to load image: ${src} with status ${response.status()}`);
    }
    expect(response.status()).toBe(200);
  }
});
