# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: billing.spec.js >> Billing >> Verify user has an active subscription @smoke
- Location: tests/billing.spec.js:7:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for getByRole('cell', { name: /SUB_/ }).first()

```

# Page snapshot

```yaml
- generic [ref=e4]:
  - heading "404" [level=1] [ref=e5]
  - paragraph [ref=e6]: Page not found
  - link "Go back home" [ref=e7] [cursor=pointer]:
    - /url: /
```

# Test source

```ts
  1  | const {test, expect } = require('@playwright/test');
  2  | const SignInPage = require('../Pages/SignInPage');
  3  | const DashboardPage = require('../Pages/DashboardPage');
  4  | 
  5  | test.describe('Billing', () => {
  6  | 
  7  |     test('Verify user has an active subscription @smoke', async({page}) => {
  8  | 
  9  |         const dashboardPage = new DashboardPage(page);
  10 |         
  11 |         await dashboardPage.goToSubscriptions();
  12 | 
> 13 |         await page.getByRole('cell', { name: /SUB_/ }).first().click();
     |                                                                ^ Error: locator.click: Test timeout of 30000ms exceeded.
  14 | 
  15 |         await expect(page).toHaveURL(/\/billing\/subscriptions\/.+/);
  16 |         await expect(page.locator('span').filter({ hasText: 'Active' })).toBeVisible();
  17 | 
  18 |         });
  19 | 
  20 |     
  21 | });
```