# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: custodians.spec.js >> Custodians >> Verify user can add a custodian successfully @smoke
- Location: tests/custodians.spec.js:27:5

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
          - generic [ref=e47]:
            - heading "Your Control, Always" [level=3] [ref=e48]
            - paragraph [ref=e49]: You decide who gets what, when they get it, and who helps make it happen. Update your plans anytime as your life changes.
    - generic [ref=e53]:
      - generic [ref=e54]:
        - generic [ref=e56]:
          - generic [ref=e57]:
            - heading "Welcome back" [level=2] [ref=e58]
            - paragraph [ref=e59]: Sign in to your Custodian account
          - paragraph [ref=e61]: Too many requests — please try again in 48 seconds
          - generic [ref=e62]:
            - generic [ref=e63]:
              - generic [ref=e64]: Email address*
              - generic [ref=e65]:
                - generic:
                  - generic:
                    - img
                - textbox "Email address*" [ref=e66]:
                  - /placeholder: Enter your email
                  - text: testingcstd@yopmail.com
            - generic [ref=e67]:
              - generic [ref=e68]: Password*
              - generic [ref=e69]:
                - generic:
                  - generic:
                    - img
                - textbox "Password*" [ref=e70]:
                  - /placeholder: Enter your password
                  - text: Badoooo1997#
                - button [ref=e73] [cursor=pointer]:
                  - img [ref=e74]
            - generic [ref=e77]:
              - generic [ref=e78]:
                - checkbox "Remember me" [ref=e79]
                - generic [ref=e80]: Remember me
              - link "Forgot password?" [ref=e81] [cursor=pointer]:
                - /url: /auth/forgot-password
            - button "Sign in" [ref=e82] [cursor=pointer]
          - generic [ref=e87]: Or
          - button "Sign in with Google" [ref=e88] [cursor=pointer]:
            - img [ref=e89]
            - text: Sign in with Google
          - paragraph [ref=e91]:
            - text: Don't have an account?
            - link "Sign up" [ref=e92] [cursor=pointer]:
              - /url: /auth/register
        - generic [ref=e93]:
          - link "Terms of Service" [ref=e94] [cursor=pointer]:
            - /url: /terms
          - paragraph [ref=e95]: •
          - link "Privacy Policy" [ref=e96] [cursor=pointer]:
            - /url: /privacy
          - paragraph [ref=e97]: •
          - link "Custodial Agreement" [ref=e98] [cursor=pointer]:
            - /url: /custodial-agreement
      - paragraph [ref=e99]: © 2026 Custodian. Secure every key.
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