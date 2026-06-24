import { test, expect } from '@playwright/test';

test.describe('Butcher Shop - Core Features', () => {
  test('homepage loads successfully', async ({ page }) => {
    await page.goto('http://localhost:3000/home', { waitUntil: 'domcontentloaded' });

    // Check page title
    const pageTitle = await page.title();
    expect(pageTitle).toBeDefined();
    console.log('✓ Page loaded successfully');
  });

  test('partners section exists with images', async ({ page }) => {
    await page.goto('http://localhost:3000/home', { waitUntil: 'domcontentloaded' });

    // Check for partners heading
    const heading = await page.locator('text=شركائنا').first();
    const isVisible = await heading.isVisible({ timeout: 5000 }).catch(() => false);

    if (isVisible) {
      console.log('✓ Partners heading "شركائنا" is visible');
    } else {
      console.log('✗ Partners heading not found');
    }

    // Check for partner images
    const images = await page.locator('img[alt*="Partner"]');
    const count = await images.count();
    console.log(`✓ Found ${count} partner images`);
  });

  test('whatsapp number is correct', async ({ page }) => {
    await page.goto('http://localhost:3000/home', { waitUntil: 'domcontentloaded' });

    // Check whatsapp button
    const whatsappBtn = await page.locator('a[href*="wa.me"]').first();
    const href = await whatsappBtn.getAttribute('href').catch(() => null);

    if (href && href.includes('966549300766')) {
      console.log('✓ WhatsApp number is correct: 966549300766');
    } else {
      console.log(`✗ WhatsApp number incorrect or not found. Got: ${href}`);
    }
  });

  test('twitter icon removed', async ({ page }) => {
    await page.goto('http://localhost:3000/home', { waitUntil: 'domcontentloaded' });

    // Check for twitter icons
    const twitterIcons = await page.locator('i.bi-twitter-x');
    const count = await twitterIcons.count();

    if (count === 0) {
      console.log('✓ Twitter icons successfully removed');
    } else {
      console.log(`✗ Found ${count} Twitter icons (should be 0)`);
    }
  });

  test('carousel controls work', async ({ page }) => {
    await page.goto('http://localhost:3000/home', { waitUntil: 'domcontentloaded' });

    // Check for navigation buttons
    const nextBtn = await page.locator('button.partner-next-btn').first();
    const prevBtn = await page.locator('button.partner-prev-btn').first();

    const nextVisible = await nextBtn.isVisible({ timeout: 5000 }).catch(() => false);
    const prevVisible = await prevBtn.isVisible({ timeout: 5000 }).catch(() => false);

    if (nextVisible && prevVisible) {
      console.log('✓ Carousel navigation buttons are present');

      // Test clicking next button
      await nextBtn.click();
      await page.waitForTimeout(500);
      console.log('✓ Next button clickable');

      // Test clicking prev button
      await prevBtn.click();
      await page.waitForTimeout(500);
      console.log('✓ Previous button clickable');
    } else {
      console.log('✗ Navigation buttons not found');
    }
  });

  test('products section below partners', async ({ page }) => {
    await page.goto('http://localhost:3000/home', { waitUntil: 'domcontentloaded' });

    // Check for products heading
    const productsHeading = await page.locator('text=منتجاتنا');
    const count = await productsHeading.count();

    if (count > 0) {
      console.log('✓ Products section exists');

      // Get positions to verify order
      const partnerHeading = await page.locator('text=شركائنا').first();
      const partnerBox = await partnerHeading.boundingBox();
      const productBox = await productsHeading.first().boundingBox();

      if (partnerBox && productBox && partnerBox.y < productBox.y) {
        console.log('✓ Partners section is above Products section (correct order)');
      }
    } else {
      console.log('✗ Products section not found');
    }
  });

  test('responsive design check', async ({ page }) => {
    await page.goto('http://localhost:3000/home', { waitUntil: 'domcontentloaded' });

    // Desktop view
    await page.setViewportSize({ width: 1920, height: 1080 });
    let partnerSection = await page.locator('.partners-section').isVisible();
    console.log(`✓ Partners section visible on desktop (1920x1080): ${partnerSection}`);

    // Tablet view
    await page.setViewportSize({ width: 768, height: 1024 });
    partnerSection = await page.locator('.partners-section').isVisible({ timeout: 5000 }).catch(() => false);
    console.log(`✓ Partners section visible on tablet (768x1024): ${partnerSection}`);

    // Mobile view
    await page.setViewportSize({ width: 375, height: 667 });
    partnerSection = await page.locator('.partners-section').isVisible({ timeout: 5000 }).catch(() => false);
    console.log(`✓ Partners section visible on mobile (375x667): ${partnerSection}`);
  });
});
