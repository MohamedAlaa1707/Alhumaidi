# Playwright Test Setup

## Installation
Playwright has been installed as a development dependency:
```bash
npm install -D @playwright/test
```

## Configuration
Created `playwright.config.ts` with:
- Test directory: `./tests`
- Multiple browser targets (Chrome, Firefox, Safari)
- Mobile device testing (Android, iOS)
- Auto web server startup on port 3000
- HTML reporting
- Screenshot and video capture on failure

## Test Files

### 1. `tests/home.spec.ts`
Comprehensive test suite with 18 tests covering:
- ✅ Page loading
- ✅ Partners section visibility
- ✅ Partner images carousel
- ✅ Navigation controls
- ✅ Dot indicators
- ✅ Auto-scrolling
- ✅ Products section positioning
- ✅ WhatsApp button verification
- ✅ Menu links
- ✅ Social icons (Twitter removed, Facebook/Instagram present)
- ✅ Image slider
- ✅ Responsive design (desktop, tablet, mobile)
- ✅ Console error checking
- ✅ Heading hierarchy

### 2. `tests/simple.spec.ts`
Simplified test suite with 7 focused tests:
- Homepage loads successfully
- Partners section exists with images
- WhatsApp number is correct (966549300766)
- Twitter icon removed (0 instances)
- Carousel controls work
- Products section below partners
- Responsive design check (3 viewport sizes)

## Running Tests

### Run all tests
```bash
npx playwright test
```

### Run specific browser
```bash
npx playwright test --project=chromium
```

### Run specific test file
```bash
npx playwright test tests/simple.spec.ts
```

### Run in headed mode (see browser)
```bash
npx playwright test --headed
```

### View test report
```bash
npx playwright show-report
```

## Test Results Location
Test results and videos are saved to: `test-results/`

## Key Test Cases

### Partners Section Tests
```typescript
✅ should display partners section with heading
✅ should display partner images in carousel
✅ should have partner navigation controls (prev/next buttons)
✅ should have partner dot indicators
✅ should navigate partners carousel with next button
✅ should navigate partners carousel with previous button
```

### Feature Verification Tests
```typescript
✅ should have whatsapp button with correct phone number (966549300766)
✅ should not have twitter icon (removed)
✅ should have facebook and instagram social icons
✅ should display slider with multiple images
```

### Responsive Tests
```typescript
✅ should have responsive partner section on desktop (1920x1080)
✅ should be responsive on mobile (375x667)
```

## Expected Test Outcomes

When running the test suite, you should see:
- All HTML elements present and visible
- Partner images loading successfully
- Navigation buttons functional
- WhatsApp URL containing correct phone number
- Zero Twitter/X icons in the DOM
- No console errors
- Proper responsive behavior across viewports

## Browser Setup

To run tests on all browsers, install them:
```bash
npx playwright install
```

This will download:
- Chromium
- Firefox
- WebKit (Safari)

## Continuous Integration

The configuration is ready for CI/CD with:
- Automatic retry logic
- Parallel test execution
- HTML report generation
- Screenshot/video artifacts on failure

## Notes

- Tests automatically start the dev server on port 3000
- Server reuse is enabled to speed up test runs
- Network idle waiting ensures all resources load
- Mobile testing validates responsive design
