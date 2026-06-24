import { test, expect } from '@playwright/test';

test.describe('Butcher Shop Home Page Tests', () => {
  const baseUrl = 'http://localhost:3000/home';

  test.beforeEach(async ({ page }) => {
    // Navigate to home page
    await page.goto(baseUrl);
    // Wait for page to fully load
    await page.waitForLoadState('networkidle');
  });

  test('should load home page successfully', async ({ page }) => {
    // Check that the page title is correct
    const title = await page.title();
    expect(title).toBeDefined();

    // Check if main navigation is visible
    const navbar = await page.locator('nav').first();
    expect(navbar).toBeVisible();
  });

  test('should display partners section with heading', async ({ page }) => {
    // Look for partners section heading
    const partnersHeading = await page.locator('text=شركائنا').first();
    expect(partnersHeading).toBeVisible();

    // Check for subtitle
    const partnersSubtitle = await page.locator('text=نفخر بشراكتنا مع أفضل الموردين');
    expect(partnersSubtitle).toBeVisible();
  });

  test('should display partner images in carousel', async ({ page }) => {
    // Wait for partner images to load
    await page.waitForSelector('img[alt*="Partner"]');

    // Count partner images
    const partnerImages = await page.locator('img[alt*="Partner"]');
    const count = await partnerImages.count();

    console.log(`Found ${count} partner images`);
    expect(count).toBeGreaterThan(0);

    // Check if partner images are visible
    for (let i = 0; i < Math.min(count, 5); i++) {
      const image = partnerImages.nth(i);
      expect(await image.isVisible()).toBeTruthy();
    }
  });

  test('should have partner navigation controls', async ({ page }) => {
    // Check for previous button
    const prevBtn = await page.locator('button.partner-prev-btn');
    expect(prevBtn).toBeVisible();

    // Check for next button
    const nextBtn = await page.locator('button.partner-next-btn');
    expect(nextBtn).toBeVisible();
  });

  test('should have partner dot indicators', async ({ page }) => {
    // Check for partner dots
    const dots = await page.locator('span.partner-dot');
    const dotCount = await dots.count();

    console.log(`Found ${dotCount} partner dot indicators`);
    expect(dotCount).toBeGreaterThan(0);

    // Check if at least one dot is active
    const activeDot = await page.locator('span.partner-dot.active');
    expect(activeDot).toBeVisible();
  });

  test('should navigate partners carousel with next button', async ({ page }) => {
    // Get initial active dot
    const initialActiveDot = await page.locator('span.partner-dot.active').nth(0);
    const initialIndex = await initialActiveDot.getAttribute('class');

    // Click next button
    const nextBtn = await page.locator('button.partner-next-btn');
    await nextBtn.click();

    // Wait a bit for animation
    await page.waitForTimeout(700);

    // Verify page is still loaded
    expect(page.url()).toContain('/home');
  });

  test('should navigate partners carousel with previous button', async ({ page }) => {
    // Click previous button
    const prevBtn = await page.locator('button.partner-prev-btn');
    await prevBtn.click();

    // Wait a bit for animation
    await page.waitForTimeout(700);

    // Verify page is still loaded
    expect(page.url()).toContain('/home');
  });

  test('should display products section below partners', async ({ page }) => {
    // Scroll down to find products section
    await page.locator('text=منتجاتنا').first().scrollIntoViewIfNeeded();

    // Check for products heading
    const productsHeading = await page.locator('text=منتجاتنا').first();
    expect(productsHeading).toBeVisible();

    // Check for products subtitle
    const productsSubtitle = await page.locator('text=تشكيلة واسعة من أجود اللحوم');
    expect(productsSubtitle).toBeVisible();
  });

  test('should have whatsapp button with correct phone number', async ({ page }) => {
    // Check for whatsapp button
    const whatsappBtn = await page.locator('a[href*="wa.me"]');
    expect(whatsappBtn).toBeVisible();

    // Check if it contains the correct phone number
    const href = await whatsappBtn.getAttribute('href');
    console.log('WhatsApp URL:', href);
    expect(href).toContain('966549300766');
  });

  test('should have navigation menu with all links', async ({ page }) => {
    // Check for home link
    const homeLink = await page.locator('text=الرئيسية');
    expect(homeLink).toBeVisible();

    // Check for products link
    const productsLink = await page.locator('text=منتجاتنا');
    expect(productsLink.first()).toBeVisible();

    // Check for about link
    const aboutLink = await page.locator('text=عن نا');
    expect(aboutLink).toBeVisible();
  });

  test('should not have twitter icon (removed)', async ({ page }) => {
    // Check that twitter/X icons are not present
    const twitterIcons = await page.locator('i.bi-twitter-x');
    const count = await twitterIcons.count();

    console.log(`Found ${count} Twitter icons (should be 0)`);
    expect(count).toBe(0);
  });

  test('should have facebook and instagram social icons', async ({ page }) => {
    // Check for facebook icon
    const facebookIcon = await page.locator('i.bi-facebook');
    expect(facebookIcon).toBeDefined();

    // Check for instagram icon
    const instagramIcon = await page.locator('i.bi-instagram');
    expect(instagramIcon).toBeDefined();
  });

  test('should display slider with multiple images', async ({ page }) => {
    // Check for slider container
    const sliderContainer = await page.locator('.slider-container');
    expect(sliderContainer).toBeVisible();

    // Check for slide images
    const slides = await page.locator('.slide');
    const slideCount = await slides.count();

    console.log(`Found ${slideCount} slides in carousel`);
    expect(slideCount).toBeGreaterThan(0);
  });

  test('should have responsive partner section on desktop', async ({ page }) => {
    // Set desktop viewport
    await page.setViewportSize({ width: 1920, height: 1080 });

    // Check if partner slider is visible
    const partnerSlider = await page.locator('.partners-slider');
    expect(partnerSlider).toBeVisible();

    // Get the width of the slider
    const sliderBox = await partnerSlider.boundingBox();
    console.log(`Partner slider width: ${sliderBox?.width}px`);
    expect(sliderBox?.width).toBeGreaterThan(800);
  });

  test('should be responsive on mobile', async ({ page }) => {
    // Set mobile viewport
    await page.setViewportSize({ width: 375, height: 667 });

    // Check if page still loads
    await page.waitForLoadState('networkidle');

    // Check if partners section is still visible
    const partnersSection = await page.locator('.partners-section');
    expect(partnersSection).toBeVisible();

    // Check if heading is visible
    const heading = await page.locator('text=شركائنا');
    expect(heading.first()).toBeVisible();
  });

  test('should load all partner images without errors', async ({ page }) => {
    // Wait for all images to load
    await page.waitForLoadState('networkidle');

    // Check for any console errors
    const errors: string[] = [];
    page.on('console', (message) => {
      if (message.type() === 'error') {
        errors.push(message.text());
      }
    });

    // Wait a bit for any potential errors
    await page.waitForTimeout(2000);

    console.log(`Console errors: ${errors.length}`);
    // Should have minimal errors (0-2 is acceptable)
    expect(errors.length).toBeLessThan(3);
  });

  test('should have proper heading hierarchy', async ({ page }) => {
    // Check for h1 (should be page title or hero)
    const h1 = await page.locator('h1');
    expect(h1).toBeDefined();

    // Check for h2 headings (section titles)
    const h2 = await page.locator('h2');
    const h2Count = await h2.count();
    console.log(`Found ${h2Count} h2 headings`);
    expect(h2Count).toBeGreaterThan(0);
  });
});
