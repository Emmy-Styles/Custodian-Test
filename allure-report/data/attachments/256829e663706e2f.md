# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: beneficiaries.spec.js >> Beneficiaries >> Verify user can add a beneficiary successfully @smoke
- Location: tests/beneficiaries.spec.js:23:5

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByText('Invitation successfully sent to tc1785588740653@yopmail.com')
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 5000ms
  - waiting for getByText('Invitation successfully sent to tc1785588740653@yopmail.com')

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
  - heading "Beneficiaries" [level=1]
  - button
- main:
  - navigation "breadcrumb":
    - list:
      - listitem:
        - link "portfolio":
          - /url: /app/beneficiaries
      - listitem: beneficiaries
  - heading "Beneficiaries" [level=1]
  - paragraph: View and manage beneficiaries.
  - heading "Beneficiaries" [level=3]
  - button "Add beneficiary"
  - button "Refresh"
  - table:
    - rowgroup:
      - row "Name Email Relationship Updated":
        - columnheader "Name"
        - columnheader "Email"
        - columnheader "Relationship"
        - columnheader "Updated"
    - rowgroup:
      - row "Test Case tc@yopmail.com Brother August 1, 2026":
        - cell "Test Case"
        - cell "tc@yopmail.com"
        - cell "Brother"
        - cell "August 1, 2026"
      - row "Paul Ogbu op@yopmail.com Mother July 28, 2026":
        - cell "Paul Ogbu"
        - cell "op@yopmail.com"
        - cell "Mother"
        - cell "July 28, 2026"
  - paragraph: Showing 1-2 of 2 beneficiaries
  - button "Previous" [disabled]
  - text: Page 1 of 1
  - button "Next" [disabled]
- heading "Invite beneficiary" [level=2]
- button
- paragraph: You can invite people to be beneficiaries, custodians or both.
- text: Email*
- textbox "Email*":
  - /placeholder: recipient@example.com
  - text: tc1785588740653@yopmail.com
- paragraph: Assign role
- checkbox "Beneficiary access" [checked]
- text: Beneficiary access
- checkbox "Custodian access"
- text: Custodian access
- paragraph: Too many requests — please try again in 41 seconds
- button "Cancel"
- button "Send invite"
```

# Test source

```ts
  1  | const {test, expect } = require('@playwright/test');
  2  | const SignInPage = require('../Pages/SignInPage');
  3  | const DashboardPage = require('../Pages/DashboardPage');
  4  | 
  5  | test.describe('Beneficiaries', () => {
  6  | 
  7  |     test.beforeEach(async ({page}) => {
  8  | 
  9  |         const dashboardPage = new DashboardPage(page);
  10 | 
  11 |         await dashboardPage.goToBeneficiaries();
  12 | 
  13 |     });
  14 | 
  15 |    test('Verify user can navigate to the Beneficiaries page @smoke', async ({ page }) => {
  16 | 
  17 | 
  18 |         await expect(page).toHaveURL(/\/beneficiaries/);
  19 |         await expect(page.getByRole('heading', { name: 'Beneficiaries' }).first()).toBeVisible();
  20 |     
  21 |     });
  22 | 
  23 |     test('Verify user can add a beneficiary successfully @smoke', async ({ page }) => {
  24 | 
  25 |         await page.getByRole('button', { name: 'Add beneficiary'}).click();
  26 | 
  27 |         const email = `tc${Date.now()}@yopmail.com`;
  28 | 
  29 |         const emailField = page.getByRole('textbox', { name: 'Email*' });
  30 | 
  31 |         await expect(emailField).toBeVisible();
  32 |         await expect(emailField).toBeEditable();
  33 | 
  34 |         await emailField.click();
  35 |         await emailField.fill(email);
  36 | 
  37 |         await expect(emailField).toHaveValue(email);
  38 | 
  39 |         await page.getByRole('button', { name: 'Send invite' }).click();
  40 | 
> 41 |         await expect(page.getByText(`Invitation successfully sent to ${email}`)).toBeVisible();
     |                                                                                  ^ Error: expect(locator).toBeVisible() failed
  42 |     
  43 |     });
  44 | 
  45 |     test('Verify user can view beneficiary details @smoke', async ({ page }) => {
  46 | 
  47 |             // Open the first beneficiary
  48 |             await page.getByRole('cell', { name: 'Test Case' }).click();
  49 | 
  50 |             // Verify navigation
  51 |             await expect(page).toHaveURL(/\/beneficiaries\/\d+$/);
  52 | 
  53 |             // Verify profile page loaded
  54 |             await expect(
  55 |                 page.getByRole('heading', { name: 'Beneficiary profile' })
  56 |             ).toBeVisible();
  57 | 
  58 |             await expect(page.getByText('Name')).toBeVisible();
  59 |             await expect(page.getByText('Email')).toBeVisible();
  60 |             await expect(page.getByText('Relationship')).toBeVisible();
  61 | 
  62 |     });
  63 | 
  64 | 
  65 |     test('Verify user can update beneficiary relationship @smoke', async({page}) => {
  66 |         await page.getByRole('cell', { name: 'Test Case' }).click();
  67 |         await page.getByRole('button', { name: 'Update'}).click();
  68 |         await page.getByLabel('Relationship*').selectOption({ label: 'Brother' });
  69 |         await page.getByRole('button', { name: 'Update Relationship'}).click();
  70 | 
  71 |         await expect(page.getByText('Relationship Updated')).toBeVisible();
  72 | 
  73 |         await expect(
  74 |         page.getByText("The beneficiary's relationship has been successfully updated.")
  75 |         ).toBeVisible();
  76 | 
  77 | 
  78 |     });
  79 | });
```