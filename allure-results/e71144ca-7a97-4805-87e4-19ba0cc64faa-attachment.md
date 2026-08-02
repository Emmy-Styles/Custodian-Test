# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: setup/auth.setup.js >> Authenticate
- Location: tests/setup/auth.setup.js:4:1

# Error details

```
Error: expect(page).toHaveURL(expected) failed

Expected pattern: /\/app/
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
  - text: testingcstd@yopmail.com
- text: Password*
- textbox "Password*":
  - /placeholder: Enter your password
  - text: Badoooo1997#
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
  1  | const { test, expect } = require('@playwright/test');
  2  | const SignInPage = require('../../Pages/SignInPage');
  3  | 
  4  | test('Authenticate', async ({ page }) => {
  5  | 
  6  |     const signInPage = new SignInPage(page);
  7  | 
  8  |     await signInPage.goto();
  9  |     await signInPage.signIn();
  10 | 
> 11 |     await expect(page).toHaveURL(/\/app/);
     |                        ^ Error: expect(page).toHaveURL(expected) failed
  12 | 
  13 |     await page.context().storageState({
  14 |         path: 'playwright/.auth/user.json'
  15 |     });
  16 | 
  17 | });
```