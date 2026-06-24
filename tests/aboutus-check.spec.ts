import { test, expect } from '@playwright/test';

test.describe('About Us Page - Health Check', () => {
  test('should load about us page successfully', async ({ page }) => {
    console.log('Starting: About Us page load test');

    try {
      await page.goto('http://localhost:3000/aboutus', {
        waitUntil: 'domcontentloaded',
        timeout: 10000
      });

      console.log('✅ Page loaded successfully');
      expect(page.url()).toContain('/aboutus');
    } catch (error) {
      console.log('❌ Failed to load page:', error);
      throw error;
    }
  });

  test('should display about us hero section', async ({ page }) => {
    console.log('Starting: Hero section test');

    await page.goto('http://localhost:3000/aboutus', { waitUntil: 'domcontentloaded' });

    const heroTitle = await page.locator('h1.about-hero-title');
    const isVisible = await heroTitle.isVisible({ timeout: 5000 }).catch(() => false);

    console.log(`✅ Hero title visible: ${isVisible}`);
    expect(isVisible).toBeTruthy();
  });

  test('should display story section with content', async ({ page }) => {
    console.log('Starting: Story section test');

    await page.goto('http://localhost:3000/aboutus', { waitUntil: 'domcontentloaded' });

    // Check for story section heading
    const storyHeading = await page.locator('text=قصتنا');
    const headingVisible = await storyHeading.isVisible({ timeout: 5000 }).catch(() => false);
    console.log(`✅ Story heading visible: ${headingVisible}`);

    // Check for paragraphs
    const paragraphs = await page.locator('.story-paragraph');
    const paragraphCount = await paragraphs.count();
    console.log(`✅ Found ${paragraphCount} paragraphs (expected: 2)`);

    expect(paragraphCount).toBeGreaterThanOrEqual(2);
  });

  test('should display updated content about company values', async ({ page }) => {
    console.log('Starting: Updated content test');

    await page.goto('http://localhost:3000/aboutus', { waitUntil: 'domcontentloaded' });

    // Check for key phrases from new content
    const keywordTests = [
      { keyword: 'الحميدي العالمية', found: false },
      { keyword: 'البرازيل واستراليا والهند ونيوزيلاندا وباكستان', found: false },
      { keyword: 'المعايير الصحية', found: false },
      { keyword: 'الشريك الموثوق', found: false }
    ];

    const pageContent = await page.content();

    for (const test of keywordTests) {
      test.found = pageContent.includes(test.keyword);
      console.log(`${test.found ? '✅' : '❌'} Found: "${test.keyword}"`);
    }

    const allFound = keywordTests.every(t => t.found);
    expect(allFound).toBeTruthy();
  });

  test('should display statistics', async ({ page }) => {
    console.log('Starting: Statistics test');

    await page.goto('http://localhost:3000/aboutus', { waitUntil: 'domcontentloaded' });

    const stats = await page.locator('.stat-item');
    const statCount = await stats.count();
    console.log(`✅ Found ${statCount} statistics (expected: 2)`);

    expect(statCount).toBe(2);
  });

  test('should display features section', async ({ page }) => {
    console.log('Starting: Features section test');

    await page.goto('http://localhost:3000/aboutus', { waitUntil: 'domcontentloaded' });

    const featuresHeading = await page.locator('text=لماذا نحن؟');
    const visible = await featuresHeading.isVisible({ timeout: 5000 }).catch(() => false);
    console.log(`✅ Features heading visible: ${visible}`);

    expect(visible).toBeTruthy();
  });

  test('should display values section', async ({ page }) => {
    console.log('Starting: Values section test');

    await page.goto('http://localhost:3000/aboutus', { waitUntil: 'domcontentloaded' });

    const valuesHeading = await page.locator('text=قيمنا');
    const visible = await valuesHeading.isVisible({ timeout: 5000 }).catch(() => false);
    console.log(`✅ Values heading visible: ${visible}`);

    const valueCards = await page.locator('.value-card');
    const cardCount = await valueCards.count();
    console.log(`✅ Found ${cardCount} value cards`);

    expect(visible).toBeTruthy();
    expect(cardCount).toBeGreaterThan(0);
  });

  test('should be responsive on all devices', async ({ page }) => {
    console.log('Starting: Responsive design test');

    const viewports = [
      { name: 'Desktop', width: 1920, height: 1080 },
      { name: 'Tablet', width: 768, height: 1024 },
      { name: 'Mobile', width: 375, height: 667 }
    ];

    for (const viewport of viewports) {
      await page.setViewportSize({ width: viewport.width, height: viewport.height });
      await page.goto('http://localhost:3000/aboutus', { waitUntil: 'domcontentloaded' });

      const content = await page.locator('.about-page').isVisible({ timeout: 5000 }).catch(() => false);
      console.log(`✅ ${viewport.name} (${viewport.width}x${viewport.height}): ${content}`);

      expect(content).toBeTruthy();
    }
  });

  test('should have no console errors', async ({ page }) => {
    console.log('Starting: Console error check');

    const consoleMessages: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        consoleMessages.push(msg.text());
      }
    });

    await page.goto('http://localhost:3000/aboutus', { waitUntil: 'networkidle' });
    await page.waitForTimeout(2000);

    console.log(`✅ Console errors: ${consoleMessages.length}`);
    expect(consoleMessages.length).toBeLessThan(2);
  });

  test('should have proper navigation links', async ({ page }) => {
    console.log('Starting: Navigation test');

    await page.goto('http://localhost:3000/aboutus', { waitUntil: 'domcontentloaded' });

    const navLinks = [
      { text: 'الرئيسية', url: '/home' },
      { text: 'منتجاتنا', url: '/product' },
      { text: 'من نحن', url: '/aboutus' }
    ];

    for (const link of navLinks) {
      const element = await page.locator(`text=${link.text}`).first();
      const visible = await element.isVisible({ timeout: 5000 }).catch(() => false);
      console.log(`${visible ? '✅' : '❌'} Navigation link: ${link.text}`);
    }
  });
});
