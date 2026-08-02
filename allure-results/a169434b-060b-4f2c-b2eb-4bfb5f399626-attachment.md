# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: custodians.spec.js >> Custodians >> Verify user can navigate to the Custodians page @smoke
- Location: tests/custodians.spec.js:15:4

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('heading', { name: 'Custodians' })
Expected: visible
Error: strict mode violation: getByRole('heading', { name: 'Custodians' }) resolved to 3 elements:
    1) <h1 class="text-sm font-semibold text-slate-100 sm:text-base">Custodians</h1> aka getByRole('banner').getByRole('heading', { name: 'Custodians' })
    2) <h1 class="text-3xl font-semibold tracking-tight text-slate-50">Custodians</h1> aka locator('section').getByRole('heading', { name: 'Custodians' })
    3) <h3 class="text-lg font-semibold leading-tight tracking-tight text-slate-100 text-base font-semibold text-slate-200">Custodians</h3> aka locator('h3')

Call log:
  - Expect "toBeVisible" with timeout 5000ms
  - waiting for getByRole('heading', { name: 'Custodians' })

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
                - generic [ref=e18]: Overview
            - listitem [ref=e19]:
              - button "Assets" [ref=e20] [cursor=pointer]:
                - img [ref=e22]
                - generic [ref=e25]: Assets
            - listitem [ref=e26]:
              - button "Invitations" [ref=e27] [cursor=pointer]:
                - img [ref=e29]
                - generic [ref=e32]: Invitations
            - listitem [ref=e33]:
              - button "Custodians" [ref=e34] [cursor=pointer]:
                - img [ref=e36]
                - generic [ref=e39]: Custodians
            - listitem [ref=e40]:
              - button "Beneficiaries" [ref=e41] [cursor=pointer]:
                - img [ref=e43]
                - generic [ref=e48]: Beneficiaries
            - listitem [ref=e49]:
              - button "Receivables" [ref=e50] [cursor=pointer]:
                - img [ref=e52]
                - generic [ref=e55]: Receivables
            - listitem [ref=e56]:
              - button "Transfers" [ref=e57] [cursor=pointer]:
                - img [ref=e59]
                - generic [ref=e62]: Transfers
            - listitem [ref=e63]:
              - button "Settings" [ref=e64] [cursor=pointer]:
                - img [ref=e66]
                - generic [ref=e73]: Settings
        - generic [ref=e74]:
          - paragraph [ref=e75]: Billing
          - list [ref=e76]:
            - listitem [ref=e77]:
              - button "Subscriptions" [ref=e78] [cursor=pointer]:
                - img [ref=e80]
                - generic [ref=e83]: Subscriptions
            - listitem [ref=e84]:
              - button "Outstanding Payment" [ref=e85] [cursor=pointer]:
                - img [ref=e87]
                - generic [ref=e90]: Outstanding Payment
      - generic [ref=e91]:
        - generic [ref=e92] [cursor=pointer]:
          - generic [ref=e93]: TC
          - generic [ref=e94]:
            - paragraph [ref=e95]: Testing Custodiann
            - paragraph [ref=e96]: testingcstd@yopmail.com
        - button "Sign out" [ref=e97] [cursor=pointer]:
          - generic [ref=e98]:
            - img [ref=e100]
            - text: Sign out
  - generic [ref=e103]:
    - banner [ref=e104]:
      - generic [ref=e105]:
        - heading "Custodians" [level=1] [ref=e107]
        - button [ref=e109] [cursor=pointer]:
          - img [ref=e110]
    - main [ref=e113]:
      - generic [ref=e114]:
        - generic [ref=e117]:
          - heading "Custodians" [level=1] [ref=e118]
          - paragraph [ref=e119]: View and manage custodians.
        - generic [ref=e120]:
          - generic [ref=e121]:
            - heading "Custodians" [level=3] [ref=e122]
            - generic [ref=e123]:
              - button "Add custodian" [ref=e124] [cursor=pointer]
              - button "Refresh" [ref=e125] [cursor=pointer]:
                - img [ref=e126]
                - text: Refresh
          - generic [ref=e131]:
            - table [ref=e134]:
              - rowgroup [ref=e135]:
                - row "First Name Last Name Email Phone Number" [ref=e136]:
                  - columnheader "First Name" [ref=e137]
                  - columnheader "Last Name" [ref=e138]
                  - columnheader "Email" [ref=e139]
                  - columnheader "Phone Number" [ref=e140]
              - rowgroup [ref=e141]:
                - row "Test Cases testcustodian@yopmail.com +2348130279740" [ref=e142] [cursor=pointer]:
                  - cell "Test" [ref=e143]
                  - cell "Cases" [ref=e144]
                  - cell "testcustodian@yopmail.com" [ref=e145]
                  - cell "+2348130279740" [ref=e146]
            - generic [ref=e147]:
              - paragraph [ref=e148]: Showing 1-1 of 1 custodians
              - generic [ref=e149]:
                - button "Previous" [disabled] [ref=e150]
                - generic [ref=e151]: Page 1 of 1
                - button "Next" [disabled] [ref=e152]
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
  9  |         const dashboardPage = new DashboardPage(page);
  10 | 
  11 |         await dashboardPage.goToCustodians();
  12 | 
  13 |     });
  14 | 
  15 |    test('Verify user can navigate to the Custodians page @smoke', async ({ page }) => {
  16 | 
  17 | 
  18 |         await expect(page).toHaveURL(`${process.env.BASE_URL}app/custodians`);
> 19 |         await expect(page.getByRole('heading', { name: 'Custodians' })).toBeVisible();
     |                                                                         ^ Error: expect(locator).toBeVisible() failed
  20 |     
  21 |     });
  22 | 
  23 |     test('Verify user can add a custodian successfully @smoke', async ({ page }) => {
  24 | 
  25 |         await page.getByRole('button', { name: 'Add custodian'}).click();
  26 | 
  27 |         await page.getByRole('textbox', { name: 'Email*' }).click();
  28 | 
  29 |         const email = `tc${Date.now()}@yopmail.com`;
  30 | 
  31 |         await page.getByRole('textbox', { name: 'Email*' }).fill(email);
  32 | 
  33 |         await page.getByRole('button', { name: 'Send invite' }).click();
  34 | 
  35 |         await expect(page.getByText(`Invitation successfully sent to ${email}`)).toBeVisible();
  36 |     
  37 |     });
  38 | 
  39 |     test('Verify user can view custodian details @smoke', async ({ page }) => {
  40 | 
  41 |             // Open the first custodian
  42 |             await page.getByRole('cell', { name: 'Test', exact: true }).click();
  43 | 
  44 |             // Verify navigation
  45 |             await expect(page).toHaveURL(/\/custodians\/\d+$/);
  46 | 
  47 |             // Verify profile page loaded
  48 |             await expect(
  49 |                 page.getByRole('heading', { name: 'Custodian profile' })
  50 |             ).toBeVisible();
  51 | 
  52 |             await expect(page.getByText('Name')).toBeVisible();
  53 |             await expect(page.getByText('Email')).toBeVisible();
  54 |             await expect(page.getByText('Phone')).toBeVisible();
  55 | 
  56 |     });    
  57 | 
  58 | 
  59 | });
```