# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: custodians.spec.js >> Custodians >> Verify user can add a custodian successfully @smoke
- Location: tests/custodians.spec.js:23:5

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByText('Invitation successfully sent to tc1785697303245@yopmail.com')
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 5000ms
  - waiting for getByText('Invitation successfully sent to tc1785697303245@yopmail.com')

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
  - paragraph: Testing Custodian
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
- heading "Invite custodian" [level=2]
- button
- paragraph: You can invite people to be custodians, beneficiaries or both.
- text: Email*
- textbox "Email*":
  - /placeholder: recipient@example.com
- paragraph: Assign role
- checkbox "Custodian access" [checked]
- text: Custodian access
- checkbox "Beneficiary access"
- text: Beneficiary access
- button "Cancel"
- button "Send invite"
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
  18 |         await expect(page).toHaveURL(`${process.env.BASE_URL}app/custodians`);
  19 |         await expect(page.getByRole('heading', { name: 'Custodians' }).first()).toBeVisible();
  20 |     
  21 |     });
  22 | 
  23 |     test('Verify user can add a custodian successfully @smoke', async ({ page }) => {
  24 | 
  25 |         await page.getByRole('button', { name: 'Add custodian'}).click();
  26 | 
  27 |         await page.getByRole('textbox', { name: 'Email*' }).click();
  28 | 
  29 |         const email = `tc${Date.now()}@yopmail.com`;
  30 | 
  31 |         await page.getByRole('textbox', { name: 'Email*' }).fill(email);
  32 | 
  33 |         await page.getByRole('button', { name: 'Send invite' }).click();
  34 | 
> 35 |         await expect(page.getByText(`Invitation successfully sent to ${email}`)).toBeVisible();
     |                                                                                  ^ Error: expect(locator).toBeVisible() failed
  36 |     
  37 |     });
  38 | 
  39 |     test('Verify user can view custodian details @smoke', async ({ page }) => {
  40 | 
  41 |             // Open the first custodian
  42 |             await page.getByRole('cell', { name: 'Test', exact: true }).click();
  43 | 
  44 |             // Verify navigation
  45 |             await expect(page).toHaveURL(/\/custodians\/\d+$/);
  46 | 
  47 |             // Verify profile page loaded
  48 |             await expect(
  49 |                 page.getByRole('heading', { name: 'Custodian profile' })
  50 |             ).toBeVisible();
  51 | 
  52 |             await expect(page.getByText('Name')).toBeVisible();
  53 |             await expect(page.getByText('Email')).toBeVisible();
  54 |             await expect(page.getByText('Phone')).toBeVisible();
  55 | 
  56 |     });    
  57 | 
  58 | 
  59 | });
```