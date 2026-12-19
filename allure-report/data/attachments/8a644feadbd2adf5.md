# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: setup/auth.setup.js >> Authenticate
- Location: tests/setup/auth.setup.js:4:1

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.fill: Test timeout of 30000ms exceeded.
Call log:
  - waiting for getByPlaceholder('Enter your email')
    - locator resolved to <input value="" required="" type="email" id="email-address" autocomplete="email" placeholder="Enter your email" class="block w-full px-3 py-2 border border-slate-700 rounded-lg shadow-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-slate-800/40 disabled:text-slate-400 disabled:cursor-not-allowed bg-slate-800 text-slate-200 pl-10"/>
    - fill("testingcstd@yopmail.com")
  - attempting fill action
    - waiting for element to be visible, enabled and editable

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
          - generic [ref=e60]:
            - generic [ref=e61]:
              - generic [ref=e62]: Email address*
              - generic [ref=e63]:
                - generic:
                  - generic:
                    - img
                - textbox "Email address*" [ref=e64]:
                  - /placeholder: Enter your email
            - generic [ref=e65]:
              - generic [ref=e66]: Password*
              - generic [ref=e67]:
                - generic:
                  - generic:
                    - img
                - textbox "Password*" [ref=e68]:
                  - /placeholder: Enter your password
                - button [ref=e71] [cursor=pointer]:
                  - img [ref=e72]
            - generic [ref=e75]:
              - generic [ref=e76]:
                - checkbox "Remember me" [ref=e77]
                - generic [ref=e78]: Remember me
              - link "Forgot password?" [ref=e79] [cursor=pointer]:
                - /url: /auth/forgot-password
            - button "Sign in" [disabled] [ref=e80]
          - generic [ref=e85]: Or
          - button "Sign in with Google" [ref=e86] [cursor=pointer]:
            - img [ref=e87]
            - text: Sign in with Google
          - paragraph [ref=e89]:
            - text: Don't have an account?
            - link "Sign up" [ref=e90] [cursor=pointer]:
              - /url: /auth/register
        - generic [ref=e91]:
          - link "Terms of Service" [ref=e92] [cursor=pointer]:
            - /url: /terms
          - paragraph [ref=e93]: •
          - link "Privacy Policy" [ref=e94] [cursor=pointer]:
            - /url: /privacy
          - paragraph [ref=e95]: •
          - link "Custodial Agreement" [ref=e96] [cursor=pointer]:
            - /url: /custodial-agreement
      - paragraph [ref=e97]: © 2026 Custodian. Secure every key.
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
  10 |         this.closeButton = page.locator('.driver-popover-close-btn');
  11 |         
  12 |     }
  13 | 
  14 |     async goto() {
  15 |         await this.page.goto('/');
  16 |     }
  17 | 
  18 |     async signIn() {
  19 |         await this.signInLink.click();
> 20 |         await this.emailInput.fill(process.env.USER_EMAIL);
     |                               ^ Error: locator.fill: Test timeout of 30000ms exceeded.
  21 |         await this.passwordInput.fill(process.env.USER_PASSWORD);
  22 |         await this.signInButton.click();
  23 |         // await this.closeButton.click();
  24 |         if (await this.closeButton.isVisible()) {
  25 |         await this.closeButton.click();
  26 |         }
  27 | 
  28 |     
  29 |         
  30 |     }
  31 | 
  32 |     async signInWithCredentials(email, password) {
  33 |         await this.signInLink.click();
  34 |         await this.emailInput.fill(email);
  35 |         await this.passwordInput.fill(password);
  36 |         await this.signInButton.click();
  37 |     }
  38 | }
  39 | 
  40 | module.exports = SignInPage;
```