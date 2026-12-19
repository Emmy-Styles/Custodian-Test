# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: beneficiaries.spec.js >> Beneficiaries >> Verify user can navigate to the Beneficiaries page @smoke
- Location: tests/beneficiaries.spec.js:15:4

# Error details

```
Error: expect(page).toHaveURL(expected) failed

Expected pattern: /\/beneficiaries/
Received string:  "https://custodian.izypro.xyz/auth/login"
Timeout: 5000ms

Call log:
  - Expect "toHaveURL" with timeout 5000ms
    14 × unexpected value "https://custodian.izypro.xyz/auth/login"

```

```yaml
- banner:
  - link "Custodian Logo":
    - /url: /
    - img "Custodian Logo"
  - navigation:
    - link "How it Works":
      - /url: /#how-it-works
    - link "Security":
      - /url: /#security
    - link "Pricing":
      - /url: /pricing
    - link "Support":
      - /url: /support
    - link "Sign In":
      - /url: /auth/login
    - link "Get Started":
      - /url: /auth/register
      - button "Get Started"
- heading "Custodian" [level=1]
- paragraph: Protect what you are are building today, so your loved ones can inherit it tomorrow.
- heading "Your Family's Safety Net" [level=3]
- paragraph: If something happens to you, your loved ones won't be left searching through passwords or locked out of accounts. They'll have exactly what they need.
- heading "Protected by Design" [level=3]
- paragraph: Like a vault that needs multiple keys to open, your assets are secured by a circle of people you trust. No single person can access anything alone.
- heading "Your Control, Always" [level=3]
- paragraph: You decide who gets what, when they get it, and who helps make it happen. Update your plans anytime as your life changes.
- heading "Welcome back" [level=2]
- paragraph: Sign in to your Custodian account
- text: Email address*
- textbox "Email address*":
  - /placeholder: Enter your email
- text: Password*
- textbox "Password*":
  - /placeholder: Enter your password
- button
- checkbox "Remember me"
- text: Remember me
- link "Forgot password?":
  - /url: /auth/forgot-password
- button "Sign in" [disabled]
- text: Or
- button "Sign in with Google":
  - img
  - text: Sign in with Google
- paragraph:
  - text: Don't have an account?
  - link "Sign up":
    - /url: /auth/register
- link "Terms of Service":
  - /url: /terms
- paragraph: •
- link "Privacy Policy":
  - /url: /privacy
- paragraph: •
- link "Custodial Agreement":
  - /url: /custodial-agreement
- paragraph: © 2026 Custodian. Secure every key.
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
> 18 |         await expect(page).toHaveURL(/\/beneficiaries/);
     |                            ^ Error: expect(page).toHaveURL(expected) failed
  19 |         await expect(page.getByRole('heading', { name: 'Beneficiaries' })).toBeVisible();
  20 |     
  21 |     });
  22 | 
  23 |     test('Verify user can add a beneficiary successfully @smoke', async ({ page }) => {
  24 | 
  25 |         await page.getByRole('button', { name: 'Add beneficiary'}).click();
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
  37 |     test('Verify user can view beneficiary details @smoke', async ({ page }) => {
  38 | 
  39 |             // Open the first beneficiary
  40 |             await page.getByRole('cell', { name: 'Test Case' }).click();
  41 | 
  42 |             // Verify navigation
  43 |             await expect(page).toHaveURL(/\/beneficiaries\/\d+$/);
  44 | 
  45 |             // Verify profile page loaded
  46 |             await expect(
  47 |                 page.getByRole('heading', { name: 'Beneficiary profile' })
  48 |             ).toBeVisible();
  49 | 
  50 |             await expect(page.getByText('Name')).toBeVisible();
  51 |             await expect(page.getByText('Email')).toBeVisible();
  52 |             await expect(page.getByText('Relationship')).toBeVisible();
  53 | 
  54 |     });
  55 | 
  56 | 
  57 |     test('Verify user can update beneficiary relationship @smoke', async({page}) => {
  58 |         await page.getByRole('cell', { name: 'Test Case' }).click();
  59 |         await page.getByRole('button', { name: 'Update'}).click();
  60 |         await page.getByLabel('Relationship*').selectOption({ label: 'Brother' });
  61 |         await page.getByRole('button', { name: 'Update Relationship'}).click();
  62 | 
  63 |         await expect(page.getByText('Relationship Updated')).toBeVisible();
  64 | 
  65 |         await expect(
  66 |         page.getByText("The beneficiary's relationship has been successfully updated.")
  67 |         ).toBeVisible();
  68 | 
  69 | 
  70 |     });
  71 | });
```