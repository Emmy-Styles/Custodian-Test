# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: beneficiaries.spec.js >> Beneficiaries >> Verify user can navigate to the Beneficiaries page @smoke
- Location: tests/beneficiaries.spec.js:11:4

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('heading', { name: 'Beneficiaries' })
Expected: visible
Error: strict mode violation: getByRole('heading', { name: 'Beneficiaries' }) resolved to 3 elements:
    1) <h1 class="text-sm font-semibold text-slate-100 sm:text-base">Beneficiaries</h1> aka getByRole('banner').getByRole('heading', { name: 'Beneficiaries' })
    2) <h1 class="text-3xl font-semibold tracking-tight text-slate-50">Beneficiaries</h1> aka locator('section').getByRole('heading', { name: 'Beneficiaries' })
    3) <h3 class="text-lg font-semibold leading-tight tracking-tight text-slate-100 text-base font-semibold text-slate-200">Beneficiaries</h3> aka locator('h3')

Call log:
  - Expect "toBeVisible" with timeout 5000ms
  - waiting for getByRole('heading', { name: 'Beneficiaries' })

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
        - heading "Beneficiaries" [level=1] [ref=e107]
        - button [ref=e109] [cursor=pointer]:
          - img [ref=e110]
    - main [ref=e113]:
      - generic [ref=e114]:
        - navigation "breadcrumb" [ref=e115]:
          - list [ref=e116]:
            - listitem [ref=e117]:
              - link "portfolio" [ref=e118] [cursor=pointer]:
                - /url: /app/beneficiaries
            - listitem [ref=e119]:
              - img [ref=e120]
            - listitem [ref=e122]:
              - generic [ref=e123]: beneficiaries
        - generic [ref=e126]:
          - heading "Beneficiaries" [level=1] [ref=e127]
          - paragraph [ref=e128]: View and manage beneficiaries.
        - generic [ref=e129]:
          - generic [ref=e130]:
            - heading "Beneficiaries" [level=3] [ref=e131]
            - generic [ref=e132]:
              - button "Add beneficiary" [ref=e133] [cursor=pointer]
              - button "Refresh" [ref=e134] [cursor=pointer]:
                - img [ref=e135]
                - text: Refresh
          - generic [ref=e140]:
            - table [ref=e143]:
              - rowgroup [ref=e144]:
                - row "Name Email Relationship Updated" [ref=e145]:
                  - columnheader "Name" [ref=e146]
                  - columnheader "Email" [ref=e147]
                  - columnheader "Relationship" [ref=e148]
                  - columnheader "Updated" [ref=e149]
              - rowgroup [ref=e150]:
                - row "Test Case tc@yopmail.com Brother July 28, 2026" [ref=e151] [cursor=pointer]:
                  - cell "Test Case" [ref=e152]
                  - cell "tc@yopmail.com" [ref=e153]
                  - cell "Brother" [ref=e154]
                  - cell "July 28, 2026" [ref=e155]
                - row "Paul Ogbu op@yopmail.com Mother July 28, 2026" [ref=e156] [cursor=pointer]:
                  - cell "Paul Ogbu" [ref=e157]
                  - cell "op@yopmail.com" [ref=e158]
                  - cell "Mother" [ref=e159]
                  - cell "July 28, 2026" [ref=e160]
            - generic [ref=e161]:
              - paragraph [ref=e162]: Showing 1-2 of 2 beneficiaries
              - generic [ref=e163]:
                - button "Previous" [disabled] [ref=e164]
                - generic [ref=e165]: Page 1 of 1
                - button "Next" [disabled] [ref=e166]
```

# Test source

```ts
  1  | const {test, expect } = require('@playwright/test');
  2  | const SignInPage = require('../Pages/SignInPage');
  3  | const DashboardPage = require('../Pages/DashboardPage');
  4  | 
  5  | test.describe('Beneficiaries', () => {
  6  | 
  7  |     test.beforeEach(async ({ page }) => {
  8  |     await page.goto(`${process.env.BASE_URL}app/beneficiaries`);
  9  | });
  10 | 
  11 |    test('Verify user can navigate to the Beneficiaries page @smoke', async ({ page }) => {
  12 | 
  13 | 
  14 |         await expect(page).toHaveURL(/\/beneficiaries/);
> 15 |         await expect(page.getByRole('heading', { name: 'Beneficiaries' })).toBeVisible();
     |                                                                            ^ Error: expect(locator).toBeVisible() failed
  16 |     
  17 |     });
  18 | 
  19 |     test('Verify user can add a beneficiary successfully @smoke', async ({ page }) => {
  20 | 
  21 |         await page.getByRole('button', { name: 'Add beneficiary'}).click();
  22 | 
  23 |         const email = `tc${Date.now()}@yopmail.com`;
  24 | 
  25 |         await page.getByRole('textbox', { name: 'Email*' }).fill(email);
  26 | 
  27 |         await page.getByRole('button', { name: 'Send invite' }).click();
  28 | 
  29 |         await expect(page.getByText(`Invitation successfully sent to ${email}`)).toBeVisible();
  30 |     
  31 |     });
  32 | 
  33 |     test('Verify user can view beneficiary details @smoke', async ({ page }) => {
  34 | 
  35 |             // Open the first beneficiary
  36 |             await page.getByRole('cell', { name: 'Test Case' }).click();
  37 | 
  38 |             // Verify navigation
  39 |             await expect(page).toHaveURL(/\/beneficiaries\/\d+$/);
  40 | 
  41 |             // Verify profile page loaded
  42 |             await expect(
  43 |                 page.getByRole('heading', { name: 'Beneficiary profile' })
  44 |             ).toBeVisible();
  45 | 
  46 |             await expect(page.getByText('Name')).toBeVisible();
  47 |             await expect(page.getByText('Email')).toBeVisible();
  48 |             await expect(page.getByText('Relationship')).toBeVisible();
  49 | 
  50 |     });
  51 | 
  52 | 
  53 |     test('Verify user can update beneficiary relationship @smoke', async({page}) => {
  54 |         await page.getByRole('cell', { name: 'Test Case' }).click();
  55 |         await page.getByRole('button', { name: 'Update'}).click();
  56 |         await page.getByLabel('Relationship*').selectOption({ label: 'Brother' });
  57 |         await page.getByRole('button', { name: 'Update Relationship'}).click();
  58 | 
  59 |         await expect(page.getByText('Relationship Updated')).toBeVisible();
  60 | 
  61 |         await expect(
  62 |         page.getByText("The beneficiary's relationship has been successfully updated.")
  63 |         ).toBeVisible();
  64 | 
  65 | 
  66 |     });
  67 | });
```