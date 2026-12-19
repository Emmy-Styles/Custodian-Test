# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: authentication.spec.js >> Authentication >> Verify user cannot sign in with invalid credentials @smoke
- Location: tests/authentication.spec.js:16:6

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByText(/email and password combination didn't work/i)
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 5000ms
  - waiting for getByText(/email and password combination didn't work/i)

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
  - text: invalid@yopmail.com
- text: Password*
- textbox "Password*":
  - /placeholder: Enter your password
  - text: WrongPassword123
- button
- checkbox "Remember me"
- text: Remember me
- link "Forgot password?":
  - /url: /auth/forgot-password
- button "Sign in" [disabled]:
  - img
  - text: Sign in
- text: Or
- button "Sign in with Google" [disabled]:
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
  3  | const DashboardPage = require('../Pages/DashboardPage')
  4  | 
  5  | test.describe('Authentication', () => {
  6  | 
  7  |     test('Verify user can sign in with valid credentials @smoke', async({page}) => {
  8  |         const signInPage = new SignInPage(page);
  9  |         await signInPage.goto();
  10 |         await signInPage.signIn();
  11 |         await page.getByRole('button', { name: 'Close'}).click();
  12 |         await expect(page).toHaveURL(`${process.env.BASE_URL}app`);
  13 | 
  14 |     });
  15 | 
  16 |      test('Verify user cannot sign in with invalid credentials @smoke', async({page}) => {
  17 | 
  18 |         const signInPage = new SignInPage(page);
  19 | 
  20 |         await signInPage.goto();
  21 | 
  22 |         await signInPage.signInWithCredentials(
  23 |             'invalid@yopmail.com',
  24 |             'WrongPassword123'
  25 |         );
  26 | 
  27 |         await expect(page).toHaveURL(`${process.env.BASE_URL}auth/login`);
  28 | 
> 29 |         await expect(page.getByText(/email and password combination didn't work/i)).toBeVisible();
     |                                                                                     ^ Error: expect(locator).toBeVisible() failed
  30 | 
  31 |     });
  32 | 
  33 |     test('Verify user can sign out @smoke', async({page}) => {
  34 |         const signInPage = new SignInPage(page);
  35 |         const dashboardPage = new DashboardPage(page);
  36 |         await signInPage.goto();
  37 |         await signInPage.signIn();
  38 |         await page.getByRole('button', { name: 'Close'}).click();
  39 |         await  dashboardPage.signOut();
  40 | 
  41 |         await expect(page).toHaveURL(`${process.env.BASE_URL}auth/login`)
  42 |     });
  43 | 
  44 | });
```