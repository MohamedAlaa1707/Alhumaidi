# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: home.spec.ts >> Butcher Shop Home Page Tests >> should have navigation menu with all links
- Location: tests\home.spec.ts:126:7

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('text=الرئيسية')
Expected: visible
Error: strict mode violation: locator('text=الرئيسية') resolved to 2 elements:
    1) <a href="/home" routerlink="/home" class="nav-link active" routerlinkactive="active" _ngcontent-ng-c1301186698="" ng-reflect-router-link="/home" ng-reflect-router-link-active="active">الرئيسية</a> aka getByRole('navigation').getByRole('link', { name: 'الرئيسية' })
    2) <a href="/home" routerlink="/home" _ngcontent-ng-c1301186698="" ng-reflect-router-link="/home">الرئيسية</a> aka getByRole('contentinfo').getByRole('link', { name: 'الرئيسية' })

Call log:
  - Expect "toBeVisible" with timeout 5000ms
  - waiting for locator('text=الرئيسية')

```

# Page snapshot

```yaml
- generic [ref=e2]:
  - navigation [ref=e3]:
    - generic [ref=e4]:
      - generic [ref=e5]:
        - link "اللحم الذهبي" [ref=e6] [cursor=pointer]:
          - /url: /home
          - img "اللحم الذهبي" [ref=e7]
        - list [ref=e8]:
          - listitem [ref=e9]:
            - link "الرئيسية" [ref=e10] [cursor=pointer]:
              - /url: /home
          - listitem [ref=e11]:
            - link "من نحن" [ref=e12] [cursor=pointer]:
              - /url: /aboutus
          - listitem [ref=e13]:
            - link "منتجاتنا" [ref=e14] [cursor=pointer]:
              - /url: /product
          - listitem [ref=e15]:
            - link "التزاماتنا" [ref=e16] [cursor=pointer]:
              - /url: /commitments
          - listitem [ref=e17]:
            - link "اتصل بنا" [ref=e18] [cursor=pointer]:
              - /url: /contactus
      - generic [ref=e19]:
        - link "Facebook" [ref=e20] [cursor=pointer]:
          - /url: "#"
          - generic [ref=e21]: 
        - link "Instagram" [ref=e22] [cursor=pointer]:
          - /url: "#"
          - generic [ref=e23]: 
        - link "Email" [ref=e24] [cursor=pointer]:
          - /url: mailto:info@alhumaidi.com.sa
          - generic [ref=e25]: 
  - generic [ref=e26]:
    - generic [ref=e28]:
      - heading "الحميدي للحوم الطازجة في السعودية" [level=1] [ref=e29]
      - paragraph [ref=e30]: موقع الحميدي للحوم يقدم أجود أنواع اللحوم الطازجة والمبردة والمجمدة بأعلى معايير الجودة والسلامة
    - generic [ref=e31]:
      - generic [ref=e32]:
        - img "صورة 1" [ref=e33]
        - img "صورة 2" [ref=e34]
        - img "صورة 3" [ref=e35]
        - img "صورة 4" [ref=e36]
        - img "صورة 5" [ref=e37]
        - img "صورة 6" [ref=e38]
        - img "صورة 7" [ref=e39]
        - img "صورة 8" [ref=e40]
        - img "صورة 9" [ref=e41]
        - img "صورة 10" [ref=e42]
        - img "صورة 11" [ref=e43]
        - img "صورة 12" [ref=e44]
        - img "صورة 13" [ref=e45]
        - img "صورة 14" [ref=e46]
        - img "صورة 15" [ref=e47]
        - img "صورة 16" [ref=e48]
        - img "صورة 17" [ref=e49]
        - img "صورة 18" [ref=e50]
        - img "صورة 19" [ref=e51]
        - img "صورة 20" [ref=e52]
        - img "صورة 21" [ref=e53]
        - img "صورة 22" [ref=e54]
        - img "صورة 23" [ref=e55]
        - img "صورة 24" [ref=e56]
        - img "صورة 25" [ref=e57]
        - img "صورة 26" [ref=e58]
        - img "صورة 27" [ref=e59]
        - img "صورة 28" [ref=e60]
        - img "صورة 29" [ref=e61]
        - img "صورة 30" [ref=e62]
        - img "صورة 31" [ref=e63]
        - img "صورة 32" [ref=e64]
        - img "صورة 33" [ref=e65]
        - img "صورة 34" [ref=e66]
        - img "صورة 35" [ref=e67]
        - img "صورة 36" [ref=e68]
        - img "صورة 37" [ref=e69]
        - img "صورة 38" [ref=e70]
        - img "صورة 39" [ref=e71]
        - img "صورة 40" [ref=e72]
        - img "صورة 41" [ref=e73]
        - img "صورة 42" [ref=e74]
        - img "صورة 43" [ref=e75]
        - img "صورة 44" [ref=e76]
        - img "صورة 45" [ref=e77]
        - img "صورة 46" [ref=e78]
        - img "صورة 47" [ref=e79]
        - img "صورة 48" [ref=e80]
        - img "صورة 49" [ref=e81]
        - img "صورة 50" [ref=e82]
        - img "صورة 51" [ref=e83]
        - img "صورة 52" [ref=e84]
        - img "صورة 53" [ref=e85]
        - img "صورة 54" [ref=e86]
        - img "صورة 55" [ref=e87]
        - img "صورة 56" [ref=e88]
        - img "صورة 57" [ref=e89]
        - img "صورة 58" [ref=e90]
        - img "صورة 59" [ref=e91]
      - button "" [ref=e92] [cursor=pointer]:
        - generic [ref=e93]: 
      - button "" [ref=e94] [cursor=pointer]:
        - generic [ref=e95]: 
    - generic [ref=e157]:
      - generic [ref=e158]: شركائنا
      - heading "نفخر بشراكتنا مع أفضل الموردين" [level=2] [ref=e159]
      - generic [ref=e160]:
        - button "" [ref=e161] [cursor=pointer]:
          - generic [ref=e162]: 
        - generic [ref=e164]:
          - img "Partner 2" [ref=e166] [cursor=pointer]
          - img "Partner 3" [ref=e168] [cursor=pointer]
          - img "Partner 4" [ref=e170] [cursor=pointer]
          - img "Partner 5" [ref=e172] [cursor=pointer]
          - img "Partner 6" [ref=e174] [cursor=pointer]
          - img "Partner 7" [ref=e176] [cursor=pointer]
          - img "Partner 8" [ref=e178] [cursor=pointer]
          - img "Partner 9" [ref=e180] [cursor=pointer]
          - img "Partner 10" [ref=e182] [cursor=pointer]
          - img "Partner 11" [ref=e184] [cursor=pointer]
          - img "Partner 1" [ref=e186] [cursor=pointer]
        - button "" [ref=e187] [cursor=pointer]:
          - generic [ref=e188]: 
    - generic [ref=e194]:
      - generic [ref=e195]: منتجاتنا
      - heading "تشكيلة واسعة من أجود اللحوم" [level=2] [ref=e196]
      - generic [ref=e197]:
        - button "" [ref=e198] [cursor=pointer]:
          - generic [ref=e199]: 
        - generic [ref=e201]:
          - generic [ref=e202] [cursor=pointer]:
            - img [ref=e204]
            - heading "اللحوم المبردة" [level=3] [ref=e206]
          - generic [ref=e207] [cursor=pointer]:
            - img [ref=e209]
            - heading "اللحوم المجمده" [level=3] [ref=e211]
          - generic [ref=e212] [cursor=pointer]:
            - img [ref=e214]
            - heading "لحم بقري" [level=3] [ref=e216]
          - generic [ref=e217] [cursor=pointer]:
            - img [ref=e219]
            - heading "لحم غنم" [level=3] [ref=e221]
          - generic [ref=e222] [cursor=pointer]:
            - img [ref=e224]
            - heading "لحم عجل" [level=3] [ref=e226]
          - generic [ref=e227] [cursor=pointer]:
            - img [ref=e229]
            - heading "الدجاج" [level=3] [ref=e231]
          - generic [ref=e232] [cursor=pointer]:
            - img [ref=e234]
            - heading "خضروات وفاكهة" [level=3] [ref=e236]
          - generic [ref=e237] [cursor=pointer]:
            - img [ref=e239]
            - heading "اللحوم الطازجة" [level=3] [ref=e241]
        - button "" [ref=e242] [cursor=pointer]:
          - generic [ref=e243]: 
    - generic [ref=e248]:
      - heading [level=2]
      - generic [ref=e249]:
        - generic [ref=e250]:
          - generic [ref=e252]: 
          - heading "جودة عالية" [level=3] [ref=e253]
          - paragraph [ref=e254]: نختار أفضل أنواع اللحوم بعناية فائقة
        - generic [ref=e255]:
          - generic [ref=e257]: 
          - heading "توصيل سريع" [level=3] [ref=e258]
          - paragraph [ref=e259]: نوصل طلبك لباب بيتك في أسرع وقت
        - generic [ref=e260]:
          - generic [ref=e262]: 
          - heading "ضمان الطازجة" [level=3] [ref=e263]
          - paragraph [ref=e264]: لحوم طازجة 100% مع ضمان الجودة
        - generic [ref=e265]:
          - generic [ref=e267]: 
          - heading "أسعار منافسة" [level=3] [ref=e268]
          - paragraph [ref=e269]: أفضل الأسعار مع الحفاظ على الجودة
  - contentinfo [ref=e270]:
    - generic [ref=e272]:
      - generic [ref=e273]:
        - img "الحميدي" [ref=e276]
        - list [ref=e277]:
          - listitem [ref=e278]:
            - generic [ref=e279]: 
            - generic [ref=e280]: "العنوان : الإدارة العامة (الدمام-المملكة العربية السعودية)"
          - listitem [ref=e281]:
            - generic [ref=e282]: 
            - generic [ref=e283]: "فروعنا : الدمام • الرياض • جدة"
          - listitem [ref=e284]:
            - generic [ref=e285]: 
            - generic [ref=e286]:
              - text: "الهاتف:"
              - generic [ref=e287]: 0138177775 Ext. 110
          - listitem [ref=e288]:
            - generic [ref=e289]: 
            - generic [ref=e290]:
              - generic [ref=e291]: "البريد:"
              - link "customercare@alhumaidi.com.sa" [ref=e292] [cursor=pointer]:
                - /url: mailto:customercare@alhumaidi.com.sa
              - link "info@alhumaidi.com.sa" [ref=e293] [cursor=pointer]:
                - /url: mailto:info@alhumaidi.com.sa
      - generic [ref=e294]:
        - heading "روابط سريعة" [level=4] [ref=e295]
        - list [ref=e296]:
          - listitem [ref=e297]:
            - link "الرئيسية" [ref=e298] [cursor=pointer]:
              - /url: /home
          - listitem [ref=e299]:
            - link "من نحن" [ref=e300] [cursor=pointer]:
              - /url: /aboutus
          - listitem [ref=e301]:
            - link "منتجاتنا" [ref=e302] [cursor=pointer]:
              - /url: /product
          - listitem [ref=e303]:
            - link "التزاماتنا" [ref=e304] [cursor=pointer]:
              - /url: /commitments
          - listitem [ref=e305]:
            - link "اتصل بنا" [ref=e306] [cursor=pointer]:
              - /url: /contactus
      - generic [ref=e307]:
        - heading "تابعنا" [level=4] [ref=e308]
        - generic [ref=e309]:
          - link "Facebook" [ref=e310] [cursor=pointer]:
            - /url: "#"
            - generic [ref=e311]: 
          - link "Instagram" [ref=e312] [cursor=pointer]:
            - /url: "#"
            - generic [ref=e313]: 
    - paragraph [ref=e316]:
      - text: حقوق النشر © 2018
      - strong [ref=e317]: الحميدي
      - text: . نلتزم بتقديم الأفضل لكم دائماً
  - link "WhatsApp" [ref=e318] [cursor=pointer]:
    - /url: https://wa.me/966549300766
    - img "WhatsApp" [ref=e319]
```

# Test source

```ts
  29  |     const partnersSubtitle = await page.locator('text=نفخر بشراكتنا مع أفضل الموردين');
  30  |     expect(partnersSubtitle).toBeVisible();
  31  |   });
  32  | 
  33  |   test('should display partner images in carousel', async ({ page }) => {
  34  |     // Wait for partner images to load
  35  |     await page.waitForSelector('img[alt*="Partner"]');
  36  | 
  37  |     // Count partner images
  38  |     const partnerImages = await page.locator('img[alt*="Partner"]');
  39  |     const count = await partnerImages.count();
  40  | 
  41  |     console.log(`Found ${count} partner images`);
  42  |     expect(count).toBeGreaterThan(0);
  43  | 
  44  |     // Check if partner images are visible
  45  |     for (let i = 0; i < Math.min(count, 5); i++) {
  46  |       const image = partnerImages.nth(i);
  47  |       expect(await image.isVisible()).toBeTruthy();
  48  |     }
  49  |   });
  50  | 
  51  |   test('should have partner navigation controls', async ({ page }) => {
  52  |     // Check for previous button
  53  |     const prevBtn = await page.locator('button.partner-prev-btn');
  54  |     expect(prevBtn).toBeVisible();
  55  | 
  56  |     // Check for next button
  57  |     const nextBtn = await page.locator('button.partner-next-btn');
  58  |     expect(nextBtn).toBeVisible();
  59  |   });
  60  | 
  61  |   test('should have partner dot indicators', async ({ page }) => {
  62  |     // Check for partner dots
  63  |     const dots = await page.locator('span.partner-dot');
  64  |     const dotCount = await dots.count();
  65  | 
  66  |     console.log(`Found ${dotCount} partner dot indicators`);
  67  |     expect(dotCount).toBeGreaterThan(0);
  68  | 
  69  |     // Check if at least one dot is active
  70  |     const activeDot = await page.locator('span.partner-dot.active');
  71  |     expect(activeDot).toBeVisible();
  72  |   });
  73  | 
  74  |   test('should navigate partners carousel with next button', async ({ page }) => {
  75  |     // Get initial active dot
  76  |     const initialActiveDot = await page.locator('span.partner-dot.active').nth(0);
  77  |     const initialIndex = await initialActiveDot.getAttribute('class');
  78  | 
  79  |     // Click next button
  80  |     const nextBtn = await page.locator('button.partner-next-btn');
  81  |     await nextBtn.click();
  82  | 
  83  |     // Wait a bit for animation
  84  |     await page.waitForTimeout(700);
  85  | 
  86  |     // Verify page is still loaded
  87  |     expect(page.url()).toContain('/home');
  88  |   });
  89  | 
  90  |   test('should navigate partners carousel with previous button', async ({ page }) => {
  91  |     // Click previous button
  92  |     const prevBtn = await page.locator('button.partner-prev-btn');
  93  |     await prevBtn.click();
  94  | 
  95  |     // Wait a bit for animation
  96  |     await page.waitForTimeout(700);
  97  | 
  98  |     // Verify page is still loaded
  99  |     expect(page.url()).toContain('/home');
  100 |   });
  101 | 
  102 |   test('should display products section below partners', async ({ page }) => {
  103 |     // Scroll down to find products section
  104 |     await page.locator('text=منتجاتنا').first().scrollIntoViewIfNeeded();
  105 | 
  106 |     // Check for products heading
  107 |     const productsHeading = await page.locator('text=منتجاتنا').first();
  108 |     expect(productsHeading).toBeVisible();
  109 | 
  110 |     // Check for products subtitle
  111 |     const productsSubtitle = await page.locator('text=تشكيلة واسعة من أجود اللحوم');
  112 |     expect(productsSubtitle).toBeVisible();
  113 |   });
  114 | 
  115 |   test('should have whatsapp button with correct phone number', async ({ page }) => {
  116 |     // Check for whatsapp button
  117 |     const whatsappBtn = await page.locator('a[href*="wa.me"]');
  118 |     expect(whatsappBtn).toBeVisible();
  119 | 
  120 |     // Check if it contains the correct phone number
  121 |     const href = await whatsappBtn.getAttribute('href');
  122 |     console.log('WhatsApp URL:', href);
  123 |     expect(href).toContain('966549300766');
  124 |   });
  125 | 
  126 |   test('should have navigation menu with all links', async ({ page }) => {
  127 |     // Check for home link
  128 |     const homeLink = await page.locator('text=الرئيسية');
> 129 |     expect(homeLink).toBeVisible();
      |                      ^ Error: expect(locator).toBeVisible() failed
  130 | 
  131 |     // Check for products link
  132 |     const productsLink = await page.locator('text=منتجاتنا');
  133 |     expect(productsLink.first()).toBeVisible();
  134 | 
  135 |     // Check for about link
  136 |     const aboutLink = await page.locator('text=عن نا');
  137 |     expect(aboutLink).toBeVisible();
  138 |   });
  139 | 
  140 |   test('should not have twitter icon (removed)', async ({ page }) => {
  141 |     // Check that twitter/X icons are not present
  142 |     const twitterIcons = await page.locator('i.bi-twitter-x');
  143 |     const count = await twitterIcons.count();
  144 | 
  145 |     console.log(`Found ${count} Twitter icons (should be 0)`);
  146 |     expect(count).toBe(0);
  147 |   });
  148 | 
  149 |   test('should have facebook and instagram social icons', async ({ page }) => {
  150 |     // Check for facebook icon
  151 |     const facebookIcon = await page.locator('i.bi-facebook');
  152 |     expect(facebookIcon).toBeDefined();
  153 | 
  154 |     // Check for instagram icon
  155 |     const instagramIcon = await page.locator('i.bi-instagram');
  156 |     expect(instagramIcon).toBeDefined();
  157 |   });
  158 | 
  159 |   test('should display slider with multiple images', async ({ page }) => {
  160 |     // Check for slider container
  161 |     const sliderContainer = await page.locator('.slider-container');
  162 |     expect(sliderContainer).toBeVisible();
  163 | 
  164 |     // Check for slide images
  165 |     const slides = await page.locator('.slide');
  166 |     const slideCount = await slides.count();
  167 | 
  168 |     console.log(`Found ${slideCount} slides in carousel`);
  169 |     expect(slideCount).toBeGreaterThan(0);
  170 |   });
  171 | 
  172 |   test('should have responsive partner section on desktop', async ({ page }) => {
  173 |     // Set desktop viewport
  174 |     await page.setViewportSize({ width: 1920, height: 1080 });
  175 | 
  176 |     // Check if partner slider is visible
  177 |     const partnerSlider = await page.locator('.partners-slider');
  178 |     expect(partnerSlider).toBeVisible();
  179 | 
  180 |     // Get the width of the slider
  181 |     const sliderBox = await partnerSlider.boundingBox();
  182 |     console.log(`Partner slider width: ${sliderBox?.width}px`);
  183 |     expect(sliderBox?.width).toBeGreaterThan(800);
  184 |   });
  185 | 
  186 |   test('should be responsive on mobile', async ({ page }) => {
  187 |     // Set mobile viewport
  188 |     await page.setViewportSize({ width: 375, height: 667 });
  189 | 
  190 |     // Check if page still loads
  191 |     await page.waitForLoadState('networkidle');
  192 | 
  193 |     // Check if partners section is still visible
  194 |     const partnersSection = await page.locator('.partners-section');
  195 |     expect(partnersSection).toBeVisible();
  196 | 
  197 |     // Check if heading is visible
  198 |     const heading = await page.locator('text=شركائنا');
  199 |     expect(heading.first()).toBeVisible();
  200 |   });
  201 | 
  202 |   test('should load all partner images without errors', async ({ page }) => {
  203 |     // Wait for all images to load
  204 |     await page.waitForLoadState('networkidle');
  205 | 
  206 |     // Check for any console errors
  207 |     const errors: string[] = [];
  208 |     page.on('console', (message) => {
  209 |       if (message.type() === 'error') {
  210 |         errors.push(message.text());
  211 |       }
  212 |     });
  213 | 
  214 |     // Wait a bit for any potential errors
  215 |     await page.waitForTimeout(2000);
  216 | 
  217 |     console.log(`Console errors: ${errors.length}`);
  218 |     // Should have minimal errors (0-2 is acceptable)
  219 |     expect(errors.length).toBeLessThan(3);
  220 |   });
  221 | 
  222 |   test('should have proper heading hierarchy', async ({ page }) => {
  223 |     // Check for h1 (should be page title or hero)
  224 |     const h1 = await page.locator('h1');
  225 |     expect(h1).toBeDefined();
  226 | 
  227 |     // Check for h2 headings (section titles)
  228 |     const h2 = await page.locator('h2');
  229 |     const h2Count = await h2.count();
```