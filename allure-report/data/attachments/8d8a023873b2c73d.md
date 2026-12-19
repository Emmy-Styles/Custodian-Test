# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: beneficiaries.spec.js >> Beneficiaries >> Verify user can update beneficiary relationship @smoke
- Location: tests/beneficiaries.spec.js:61:5

# Error details

```
Test timeout of 30000ms exceeded while running "beforeEach" hook.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for getByRole('button', { name: 'Close' })

```

# Page snapshot

```yaml
- generic [ref=e3]:
  - banner [ref=e4]:
    - generic [ref=e6]:
      - link "Custodian Logo" [ref=e7] [cursor=pointer]:
        - /url: /
        - img "Custodian Logo" [ref=e8]
      - navigation [ref=e9]:
        - link "How it Works" [ref=e10] [cursor=pointer]:
          - /url: /#how-it-works
        - link "Security" [ref=e11] [cursor=pointer]:
          - /url: /#security
        - link "Pricing" [ref=e12] [cursor=pointer]:
          - /url: /pricing
        - link "Support" [ref=e13] [cursor=pointer]:
          - /url: /support
        - link "Sign In" [ref=e14] [cursor=pointer]:
          - /url: /auth/login
        - link "Get Started" [ref=e15] [cursor=pointer]:
          - /url: /auth/register
          - button "Get Started" [ref=e16]
  - generic [ref=e17]:
    - generic [ref=e21]:
      - generic [ref=e22]:
        - heading "Custodian" [level=1] [ref=e23]
        - paragraph [ref=e24]: Protect what you are are building today, so your loved ones can inherit it tomorrow.
      - generic [ref=e25]:
        - generic [ref=e26]:
          - img [ref=e28]
          - generic [ref=e33]:
            - heading "Your Family's Safety Net" [level=3] [ref=e34]
            - paragraph [ref=e35]: If something happens to you, your loved ones won't be left searching through passwords or locked out of accounts. They'll have exactly what they need.
        - generic [ref=e36]:
          - img [ref=e38]
          - generic [ref=e41]:
            - heading "Protected by Design" [level=3] [ref=e42]
            - paragraph [ref=e43]: Like a vault that needs multiple keys to open, your assets are secured by a circle of people you trust. No single person can access anything alone.
        - generic [ref=e44]:
          - img [ref=e46]
          - generic [ref=e56]:
            - heading "Your Control, Always" [level=3] [ref=e57]
            - paragraph [ref=e58]: You decide who gets what, when they get it, and who helps make it happen. Update your plans anytime as your life changes.
    - generic [ref=e62]:
      - generic [ref=e63]:
        - generic [ref=e65]:
          - generic [ref=e66]:
            - heading "Welcome back" [level=2] [ref=e67]
            - paragraph [ref=e68]: Sign in to your Custodian account
          - paragraph [ref=e70]: Too many requests — please try again in 34 seconds
          - generic [ref=e71]:
            - generic [ref=e72]:
              - generic [ref=e73]: Email address*
              - generic [ref=e74]:
                - generic:
                  - generic:
                    - img
                - textbox "Email address*" [ref=e75]:
                  - /placeholder: Enter your email
                  - text: testingcstd@yopmail.com
            - generic [ref=e76]:
              - generic [ref=e77]: Password*
              - generic [ref=e78]:
                - generic:
                  - generic:
                    - img
                - textbox "Password*" [ref=e79]:
                  - /placeholder: Enter your password
                  - text: Badoooo1997#
                - button [ref=e82] [cursor=pointer]:
                  - img [ref=e83]
            - generic [ref=e86]:
              - generic [ref=e87]:
                - checkbox "Remember me" [ref=e88]
                - generic [ref=e89]: Remember me
              - link "Forgot password?" [ref=e90] [cursor=pointer]:
                - /url: /auth/forgot-password
            - button "Sign in" [ref=e91] [cursor=pointer]
          - generic [ref=e96]: Or
          - button "Sign in with Google" [ref=e97] [cursor=pointer]:
            - img [ref=e98]
            - text: Sign in with Google
          - paragraph [ref=e100]:
            - text: Don't have an account?
            - link "Sign up" [ref=e101] [cursor=pointer]:
              - /url: /auth/register
        - generic [ref=e102]:
          - link "Terms of Service" [ref=e103] [cursor=pointer]:
            - /url: /terms
          - paragraph [ref=e104]: •
          - link "Privacy Policy" [ref=e105] [cursor=pointer]:
            - /url: /privacy
          - paragraph [ref=e106]: •
          - link "Custodial Agreement" [ref=e107] [cursor=pointer]:
            - /url: /custodial-agreement
      - paragraph [ref=e108]: © 2026 Custodian. Secure every key.
```

# Test source

```ts
  1  | require('dotenv').config();
  2  | 
  3  | class SignInPage {
  4  |     constructor(page) {
  5  |         this.page = page
  6  |         this.signInLink = page.getByRole('link', { name: 'Sign In' }).first();
  7  |         this.emailInput = page.getByPlaceholder('Enter your email');
  8  |         this.passwordInput = page.getByPlaceholder('Enter your password');
  9  |         this.signInButton = page.getByRole('button', { name: 'Sign in' }).first();
  10 |         this.closeButton = page.getByRole('button', { name: 'Close' });
  11 |     }
  12 | 
  13 |     async goto() {
  14 |         await this.page.goto('/');
  15 |     }
  16 | 
  17 |     async signIn() {
  18 |         await this.signInLink.click();
  19 |         await this.emailInput.fill(process.env.USER_EMAIL);
  20 |         await this.passwordInput.fill(process.env.USER_PASSWORD);
  21 |         await this.signInButton.click();
> 22 |         await this.closeButton.click();
     |                                ^ Error: locator.click: Test timeout of 30000ms exceeded.
  23 |         
  24 |     }
  25 | }
  26 | 
  27 | module.exports = SignInPage;
```