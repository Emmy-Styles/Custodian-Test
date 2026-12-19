# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: custodians.spec.js >> Custodians >> Verify user can view custodian details @smoke
- Location: tests/custodians.spec.js:37:5

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByText('Name')
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 5000ms
  - waiting for getByText('Name')

```

```yaml
- complementary:
  - img "Custodian Logo"
  - navigation:
    - paragraph: Main
    - list:
      - listitem:
        - button "Overview"
      - listitem:
        - button "Assets"
      - listitem:
        - button "Invitations"
      - listitem:
        - button "Custodians"
      - listitem:
        - button "Beneficiaries"
      - listitem:
        - button "Receivables"
      - listitem:
        - button "Transfers"
      - listitem:
        - button "Settings"
    - paragraph: Billing
    - list:
      - listitem:
        - button "Subscriptions"
      - listitem:
        - button "Outstanding Payment"
  - text: TC
  - paragraph: Testing Custodiann
  - paragraph: testingcstd@yopmail.com
  - button "Sign out"
- banner:
  - heading "Custodians" [level=1]
  - button
- main:
  - heading "Custodian profile" [level=3]
  - paragraph: View and manage custodians.
  - button "Back"
  - button "Revoke custodian" [disabled]
  - paragraph: Too many requests — please try again in 35 seconds
```

# Test source

```ts
  1  | const {test, expect } = require('@playwright/test');
  2  | const SignInPage = require('../Pages/SignInPage');
  3  | const DashboardPage = require('../Pages/DashboardPage');
  4  | 
  5  | test.describe('Custodians', () => {
  6  | 
  7  |     test.beforeEach(async ({page}) => {
  8  | 
  9  |         const dashboardPage = new DashboardPage(page);
  10 | 
  11 |         await dashboardPage.goToCustodians();
  12 | 
  13 |     });
  14 | 
  15 |    test('Verify user can navigate to the Custodians page @smoke', async ({ page }) => {
  16 | 
  17 | 
  18 |         await expect(page).toHaveURL(`${process.env.BASE_URL}/app/custodians`);
  19 |         await expect(page.getByRole('heading', { name: 'Custodians' })).toBeVisible();
  20 |     
  21 |     });
  22 | 
  23 |     test('Verify user can add a custodian successfully @smoke', async ({ page }) => {
  24 | 
  25 |         await page.getByRole('button', { name: 'Add custodian'}).click();
  26 | 
  27 |         const email = `tc${Date.now()}@yopmail.com`;
  28 | 
  29 |         await page.getByRole('textbox', { name: 'Email*' }).fill(email);
  30 | 
  31 |         await page.getByRole('button', { name: 'Send invite' }).click();
  32 | 
  33 |         await expect(page.getByText(`Invitation successfully sent to ${email}`)).toBeVisible();
  34 |     
  35 |     });
  36 | 
  37 |     test('Verify user can view custodian details @smoke', async ({ page }) => {
  38 | 
  39 |             // Open the first custodian
  40 |             await page.getByRole('cell', { name: 'Test', exact: true }).click();
  41 | 
  42 |             // Verify navigation
  43 |             await expect(page).toHaveURL(/\/custodians\/\d+$/);
  44 | 
  45 |             // Verify profile page loaded
  46 |             await expect(
  47 |                 page.getByRole('heading', { name: 'Custodian profile' })
  48 |             ).toBeVisible();
  49 | 
> 50 |             await expect(page.getByText('Name')).toBeVisible();
     |                                                  ^ Error: expect(locator).toBeVisible() failed
  51 |             await expect(page.getByText('Email')).toBeVisible();
  52 |             await expect(page.getByText('Phone')).toBeVisible();
  53 | 
  54 |     });    
  55 | 
  56 | 
  57 | });
```