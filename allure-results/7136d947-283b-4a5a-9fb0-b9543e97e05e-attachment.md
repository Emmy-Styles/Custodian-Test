# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: settings.spec.js >> Settings >> Verify Cancel button discards changes @smoke
- Location: tests/settings.spec.js:67:5

# Error details

```
Error: expect(locator).toHaveValue(expected) failed

Locator: getByLabel('First name')
Expected: "Testing"
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toHaveValue" with timeout 5000ms
  - waiting for getByLabel('First name')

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
  5  | test.describe('Settings', () => {
  6  | 
  7  |     test.beforeEach(async ({page}) => {
  8  | 
  9  |         const dashboardPage = new DashboardPage(page);
  10 | 
  11 |         await dashboardPage.goToSettings();
  12 | 
  13 |     });
  14 | 
  15 |     test('Verify user can navigate to Settings @smoke', async ({ page }) => {
  16 | 
  17 |         await expect(page).toHaveURL(`${process.env.BASE_URL}app/settings`);
  18 | 
  19 |         await expect(page.getByRole('heading', { name: 'Settings' })).toBeVisible();
  20 | 
  21 |     });
  22 | 
  23 |     test('Verify user can update profile successfully @smoke', async ({ page }) => {
  24 | 
  25 |         // Store current phone number
  26 |         const phoneInput = page.getByLabel('Phone number');
  27 |         const originalPhone = await phoneInput.inputValue();
  28 | 
  29 |         // Generate a unique 10-digit phone number
  30 |         const newPhone = `80${Date.now().toString().slice(-8)}`;
  31 | 
  32 |         // Update phone number
  33 |         await phoneInput.fill(newPhone);
  34 | 
  35 |         // Save changes
  36 |         await page.getByRole('button', { name: 'Save changes' }).click();
  37 | 
  38 |         // Verify success message
  39 |         await expect(
  40 |             page.getByText('Profile updated')
  41 |         ).toBeVisible();
  42 | 
  43 |         // Refresh page
  44 |         await page.reload();
  45 | 
  46 |         // Verify update persisted
  47 |         await expect(phoneInput).toHaveValue(newPhone);
  48 | 
  49 |         // Restore original phone number
  50 |         await phoneInput.fill(originalPhone);
  51 | 
  52 |         await page.getByRole('button', { name: 'Save changes' }).click();
  53 | 
  54 |         // Verify restore succeeded
  55 |         await expect(
  56 |             page.getByText('Profile updated')
  57 |         ).toBeVisible();
  58 | 
  59 |         // Refresh again
  60 |         await page.reload();
  61 | 
  62 |         // Verify original value restored
  63 |         await expect(phoneInput).toHaveValue(originalPhone);
  64 | 
  65 |     });
  66 | 
  67 |     test('Verify Cancel button discards changes @smoke', async ({ page }) => {
  68 | 
  69 |         const firstNameInput = page.getByLabel('First name');
  70 |         const lastNameInput = page.getByLabel('Last name')
  71 |         const originalFirstName = await firstNameInput.inputValue();
  72 |         const originalLastName = await lastNameInput.inputValue();
  73 | 
  74 |         await firstNameInput.fill('Thomas')
  75 | 
  76 |         await lastNameInput.fill('Sankara')
  77 | 
  78 |         await page.getByRole('button', { name: 'Cancel'}).click();
  79 | 
  80 |         await expect(firstNameInput).toHaveValue(originalFirstName);
  81 | 
  82 |         await expect(lastNameInput).toHaveValue(originalLastName);
  83 | 
  84 |         await page.reload();
  85 | 
> 86 |         await expect(firstNameInput).toHaveValue(originalFirstName);
     |                                      ^ Error: expect(locator).toHaveValue(expected) failed
  87 | 
  88 |         await expect(lastNameInput).toHaveValue(originalLastName);
  89 |         
  90 |     });
  91 | 
  92 | 
  93 | });
```