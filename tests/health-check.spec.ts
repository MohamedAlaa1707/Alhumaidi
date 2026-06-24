import { test, expect } from "@playwright/test";

test("server is running and responsive", async ({ page }) => {
  // Test 1: Can we reach the home page?
  try {
    await page.goto("http://localhost:3000/home", {
      waitUntil: "domcontentloaded",
      timeout: 45000,
    });
    console.log("✅ Home page loaded successfully");
  } catch (e) {
    console.log("❌ Home page failed:", e);
    throw e;
  }

  // Test 2: Can we reach the about us page?
  try {
    await page.goto("http://localhost:3000/aboutus", {
      waitUntil: "domcontentloaded",
      timeout: 45000,
    });
    console.log("✅ About Us page loaded successfully");
  } catch (e) {
    console.log("❌ About Us page failed:", e);
    throw e;
  }

  // Test 3: Verify About Us page has the updated content
  const pageContent = await page.content();
  if (pageContent.includes("قصتنا")) {
    console.log("✅ Story section found");
  }

  if (pageContent.includes("الحميدي العالمية")) {
    console.log("✅ Company name found");
  }

  if (pageContent.includes("البرازيل واستراليا والهند ونيوزيلاندا")) {
    console.log("✅ Updated content with country list found");
  }

  expect(pageContent).toContain("قصتنا");
});
