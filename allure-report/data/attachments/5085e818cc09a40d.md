# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: authentication.spec.js >> Authentication >> Verify user can sign out @smoke
- Location: tests/authentication.spec.js:32:5

# Error details

```
TypeError: Cannot read properties of undefined (reading 'click')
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
                  - text: testingcstd@yopmail.com
            - generic [ref=e65]:
              - generic [ref=e66]: Password*
              - generic [ref=e67]:
                - generic:
                  - generic:
                    - img
                - textbox "Password*" [ref=e68]:
                  - /placeholder: Enter your password
                  - text: Badoooo1997#
                - button [ref=e71] [cursor=pointer]:
                  - img [ref=e72]
            - generic [ref=e75]:
              - generic [ref=e76]:
                - checkbox "Remember me" [ref=e77]
                - generic [ref=e78]: Remember me
              - link "Forgot password?" [ref=e79] [cursor=pointer]:
                - /url: /auth/forgot-password
            - button "Sign in" [disabled] [ref=e80]:
              - img [ref=e81]
              - text: Sign in
          - generic [ref=e88]: Or
          - button "Sign in with Google" [disabled] [ref=e89]:
            - img [ref=e90]
            - text: Sign in with Google
          - paragraph [ref=e92]:
            - text: Don't have an account?
            - link "Sign up" [ref=e93] [cursor=pointer]:
              - /url: /auth/register
        - generic [ref=e94]:
          - link "Terms of Service" [ref=e95] [cursor=pointer]:
            - /url: /terms
          - paragraph [ref=e96]: •
          - link "Privacy Policy" [ref=e97] [cursor=pointer]:
            - /url: /privacy
          - paragraph [ref=e98]: •
          - link "Custodial Agreement" [ref=e99] [cursor=pointer]:
            - /url: /custodial-agreement
      - paragraph [ref=e100]: © 2026 Custodian. Secure every key.
```

# Test source

```ts
  1  | class DashboardPage {
  2  |     constructor(page) {
  3  |         this.page = page;
  4  | 
  5  |         //Navigation
  6  |         // this.overviewButton = page.getByRole('button', { name: 'Overview' });
  7  |         // this.assetsButton = page.getByRole('button', { name: 'Assets'});
  8  |         // this.invitationsButton = page.getByRole('button', { name: 'Invitations'});
  9  |         // this.custodiansButton = page.getByRole('button', { name: 'Custodians' });
  10 |         // this.beneficiariesButton = page.getByRole('button', { name: 'Beneficiaries' });
  11 |         // this.receivablesButton = page.getByRole('button', { name: 'Receivables' });
  12 |         // this.transfersButton = page.getByRole('button', { name: 'Transfers' });
  13 |         // this.settingsButton = page.getByRole('button', { name: 'Settings' });
  14 |         // this.subscriptionsButton = page.getByRole('button', { name: 'Subscriptions' });
  15 |         // this.outstandingPaymentButton = page.getByRole('button', { name: 'Outstanding Payment' });
  16 |         // this.signOutButton = page.getByRole('button', { name: 'Sign out' })
  17 | 
  18 |     }
  19 | 
  20 |     async goToOverview() {
  21 |         await this.overviewButton.click();
  22 |     }
  23 | 
  24 |     async goToAssets() {
  25 |         await this.page.goto(`${process.env.BASE_URL}app/assets`);
  26 |     }
  27 | 
  28 |     async goToBeneficiaries() {
  29 |         await this.page.goto(`${process.env.BASE_URL}app/beneficiaries`);
  30 |     }
  31 | 
  32 |     async goToCustodians() {
  33 |         await this.page.goto(`${process.env.BASE_URL}app/custodians`);
  34 |     }
  35 | 
  36 |     async goToReceivables() {
  37 |         await this.page.goto(`${process.env.BASE_URL}app/receivables`);
  38 |     }
  39 | 
  40 |     async goToTransfers() {
  41 |         await this.page.goto(`${process.env.BASE_URL}app/transfers`);
  42 |     }
  43 | 
  44 |     async goToSettings() {
  45 |         await this.page.goto(`${process.env.BASE_URL}app/settings`);
  46 |     }
  47 | 
  48 |     async goToSubscriptions() {
  49 |         await this.page.goto(`${process.env.BASE_URL}app/billing/subscriptions`);
  50 |     }
  51 | 
  52 |     async goToOutstandingPayments() {
  53 |         await this.page.goto(`${process.env.BASE_URL}app/billing/outstanding-payment`);
  54 |     }
  55 | 
  56 |     async signOut() {
> 57 |         await this.signOutButton.click();
     |                                  ^ TypeError: Cannot read properties of undefined (reading 'click')
  58 |     }
  59 | }
  60 | 
  61 | module.exports = DashboardPage;
```