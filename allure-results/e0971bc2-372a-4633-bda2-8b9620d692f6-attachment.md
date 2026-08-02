# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: beneficiaries.spec.js >> Beneficiaries >> Verify user can add a beneficiary successfully @smoke
- Location: tests/beneficiaries.spec.js:23:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for getByRole('button', { name: 'Add beneficiary' })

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
  19 |         await expect(page.getByRole('heading', { name: 'Beneficiaries' })).toBeVisible();
  20 |     
  21 |     });
  22 | 
  23 |     test('Verify user can add a beneficiary successfully @smoke', async ({ page }) => {
  24 | 
> 25 |         await page.getByRole('button', { name: 'Add beneficiary'}).click();
     |                                                                    ^ Error: locator.click: Test timeout of 30000ms exceeded.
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