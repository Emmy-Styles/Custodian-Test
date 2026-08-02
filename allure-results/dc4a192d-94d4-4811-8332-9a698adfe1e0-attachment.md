# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: custodians.spec.js >> Custodians >> Verify user can view custodian details @smoke
- Location: tests/custodians.spec.js:41:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for getByRole('cell', { name: 'Test', exact: true })

```

# Page snapshot

```yaml
- generic [ref=e3]:
  - complementary [ref=e4]:
    - img "Custodian Logo" [ref=e7]
    - generic [ref=e8]:
      - navigation [ref=e9]:
        - generic [ref=e10]:
          - paragraph [ref=e11]: Main
          - list [ref=e12]:
            - listitem [ref=e13]:
              - button "Overview" [ref=e14] [cursor=pointer]:
                - img [ref=e16]
                - generic [ref=e21]: Overview
            - listitem [ref=e22]:
              - button "Assets" [ref=e23] [cursor=pointer]:
                - img [ref=e25]
                - generic [ref=e28]: Assets
            - listitem [ref=e29]:
              - button "Invitations" [ref=e30] [cursor=pointer]:
                - img [ref=e32]
                - generic [ref=e35]: Invitations
            - listitem [ref=e36]:
              - button "Custodians" [active] [ref=e37] [cursor=pointer]:
                - img [ref=e39]
                - generic [ref=e42]: Custodians
            - listitem [ref=e43]:
              - button "Beneficiaries" [ref=e44] [cursor=pointer]:
                - img [ref=e46]
                - generic [ref=e51]: Beneficiaries
            - listitem [ref=e52]:
              - button "Receivables" [ref=e53] [cursor=pointer]:
                - img [ref=e55]
                - generic [ref=e61]: Receivables
            - listitem [ref=e62]:
              - button "Transfers" [ref=e63] [cursor=pointer]:
                - img [ref=e65]
                - generic [ref=e68]: Transfers
            - listitem [ref=e69]:
              - button "Settings" [ref=e70] [cursor=pointer]:
                - img [ref=e72]
                - generic [ref=e79]: Settings
        - generic [ref=e80]:
          - paragraph [ref=e81]: Billing
          - list [ref=e82]:
            - listitem [ref=e83]:
              - button "Subscriptions" [ref=e84] [cursor=pointer]:
                - img [ref=e86]
                - generic [ref=e90]: Subscriptions
            - listitem [ref=e91]:
              - button "Outstanding Payment" [ref=e92] [cursor=pointer]:
                - img [ref=e94]
                - generic [ref=e98]: Outstanding Payment
      - generic [ref=e99]:
        - generic [ref=e100] [cursor=pointer]:
          - generic [ref=e101]: TC
          - generic [ref=e102]:
            - paragraph [ref=e103]: Testing Custodiann
            - paragraph [ref=e104]: testingcstd@yopmail.com
        - button "Sign out" [ref=e105] [cursor=pointer]:
          - generic [ref=e106]:
            - img [ref=e108]
            - text: Sign out
  - generic [ref=e112]:
    - banner [ref=e113]:
      - generic [ref=e114]:
        - heading "Custodians" [level=1] [ref=e116]
        - button [ref=e118] [cursor=pointer]:
          - img [ref=e119]
    - main [ref=e122]:
      - generic [ref=e123]:
        - generic [ref=e126]:
          - heading "Custodians" [level=1] [ref=e127]
          - paragraph [ref=e128]: View and manage custodians.
        - generic [ref=e129]:
          - img [ref=e134]
          - generic [ref=e138]:
            - heading "We hit a snag" [level=2] [ref=e139]
            - paragraph [ref=e140]: Too many requests — please try again in 34 seconds
          - generic [ref=e141]:
            - link "Back to dashboard" [ref=e142] [cursor=pointer]:
              - /url: /app
            - button "Try again" [ref=e143] [cursor=pointer]
```

# Test source

```ts
  1  | const {test, expect } = require('@playwright/test');
  2  | const SignInPage = require('../Pages/SignInPage');
  3  | const DashboardPage = require('../Pages/DashboardPage');
  4  | 
  5  | test.describe('Custodians', () => {
  6  | 
  7  |     test.beforeEach(async ({page}) => {
  8  | 
  9  |         const signInPage = new SignInPage(page);
  10 |         const dashboardPage = new DashboardPage(page);
  11 | 
  12 |         await signInPage.goto();
  13 |         await signInPage.signIn();
  14 | 
  15 |         await dashboardPage.goToCustodians();
  16 | 
  17 |     });
  18 | 
  19 |    test('Verify user can navigate to the Custodians page @smoke', async ({ page }) => {
  20 | 
  21 | 
  22 |         await expect(page).toHaveURL(`${process.env.BASE_URL}/app/custodians`);
  23 |         await expect(page.getByRole('heading', { name: 'Custodians' })).toBeVisible();
  24 |     
  25 |     });
  26 | 
  27 |     test('Verify user can add a custodian successfully @smoke', async ({ page }) => {
  28 | 
  29 |         await page.getByRole('button', { name: 'Add custodian'}).click();
  30 | 
  31 |         const email = `tc${Date.now()}@yopmail.com`;
  32 | 
  33 |         await page.getByRole('textbox', { name: 'Email*' }).fill(email);
  34 | 
  35 |         await page.getByRole('button', { name: 'Send invite' }).click();
  36 | 
  37 |         await expect(page.getByText(`Invitation successfully sent to ${email}`)).toBeVisible();
  38 |     
  39 |     });
  40 | 
  41 |     test('Verify user can view custodian details @smoke', async ({ page }) => {
  42 | 
  43 |             // Open the first custodian
> 44 |             await page.getByRole('cell', { name: 'Test', exact: true }).click();
     |                                                                         ^ Error: locator.click: Test timeout of 30000ms exceeded.
  45 | 
  46 |             // Verify navigation
  47 |             await expect(page).toHaveURL(/\/custodians\/\d+$/);
  48 | 
  49 |             // Verify profile page loaded
  50 |             await expect(
  51 |                 page.getByRole('heading', { name: 'Custodian profile' })
  52 |             ).toBeVisible();
  53 | 
  54 |             await expect(page.getByText('Name')).toBeVisible();
  55 |             await expect(page.getByText('Email')).toBeVisible();
  56 |             await expect(page.getByText('Phone')).toBeVisible();
  57 | 
  58 |     });    
  59 | 
  60 | 
  61 | });
```