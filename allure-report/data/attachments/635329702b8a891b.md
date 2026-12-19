# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: custodians.spec.js >> Custodians >> Verify user can navigate to the Custodians page @smoke
- Location: tests/custodians.spec.js:19:4

# Error details

```
Error: expect(page).toHaveURL(expected) failed

Expected: "https://custodian.izypro.xyz//app/custodians"
Received: "https://custodian.izypro.xyz/app/custodians"
Timeout:  5000ms

Call log:
  - Expect "toHaveURL" with timeout 5000ms
    13 × unexpected value "https://custodian.izypro.xyz/app/custodians"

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
  - heading "Custodians" [level=1]
  - paragraph: View and manage custodians.
  - heading "Custodians" [level=3]
  - button "Add custodian"
  - button "Refresh"
  - table:
    - rowgroup:
      - row "First Name Last Name Email Phone Number":
        - columnheader "First Name"
        - columnheader "Last Name"
        - columnheader "Email"
        - columnheader "Phone Number"
    - rowgroup:
      - row "Test Cases testcustodian@yopmail.com +2348130279740":
        - cell "Test"
        - cell "Cases"
        - cell "testcustodian@yopmail.com"
        - cell "+2348130279740"
  - paragraph: Showing 1-1 of 1 custodians
  - button "Previous" [disabled]
  - text: Page 1 of 1
  - button "Next" [disabled]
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
  9  |         const signInPage = new SignInPage(page);
  10 |         const dashboardPage = new DashboardPage(page);
  11 | 
  12 |         await signInPage.goto();
  13 |         await signInPage.signIn();
  14 | 
  15 |         await dashboardPage.goToCustodians();
  16 | 
  17 |     });
  18 | 
  19 |    test('Verify user can navigate to the Custodians page @smoke', async ({ page }) => {
  20 | 
  21 | 
> 22 |         await expect(page).toHaveURL(`${process.env.BASE_URL}/app/custodians`);
     |                            ^ Error: expect(page).toHaveURL(expected) failed
  23 |         await expect(page.getByRole('heading', { name: 'Custodians' })).toBeVisible();
  24 |     
  25 |     });
  26 | 
  27 |     test('Verify user can add a custodian successfully @smoke', async ({ page }) => {
  28 | 
  29 |         await page.getByRole('button', { name: 'Add custodian'}).click();
  30 | 
  31 |         const email = `tc${Date.now()}@yopmail.com`;
  32 | 
  33 |         await page.getByRole('textbox', { name: 'Email*' }).fill(email);
  34 | 
  35 |         await page.getByRole('button', { name: 'Send invite' }).click();
  36 | 
  37 |         await expect(page.getByText(`Invitation successfully sent to ${email}`)).toBeVisible();
  38 |     
  39 |     });
  40 | 
  41 |     test('Verify user can view custodian details @smoke', async ({ page }) => {
  42 | 
  43 |             // Open the first custodian
  44 |             await page.getByRole('cell', { name: 'Test', exact: true }).click();
  45 | 
  46 |             // Verify navigation
  47 |             await expect(page).toHaveURL(/\/custodians\/\d+$/);
  48 | 
  49 |             // Verify profile page loaded
  50 |             await expect(
  51 |                 page.getByRole('heading', { name: 'Custodian profile' })
  52 |             ).toBeVisible();
  53 | 
  54 |             await expect(page.getByText('Name')).toBeVisible();
  55 |             await expect(page.getByText('Email')).toBeVisible();
  56 |             await expect(page.getByText('Phone')).toBeVisible();
  57 | 
  58 |     });    
  59 | 
  60 | 
  61 | });
```