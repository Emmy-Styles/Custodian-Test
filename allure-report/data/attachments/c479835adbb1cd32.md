# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: beneficiaries.spec.js >> Beneficiaries >> Verify user can update beneficiary relationship @smoke
- Location: tests/beneficiaries.spec.js:65:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for getByRole('button', { name: 'Update' })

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
            - paragraph [ref=e95]: Testing Custodian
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
              - link "beneficiaries" [ref=e123] [cursor=pointer]:
                - /url: /app/beneficiaries
            - listitem [ref=e124]:
              - img [ref=e125]
            - listitem [ref=e127]:
              - generic [ref=e128]: beneficiary
        - generic [ref=e129]:
          - generic [ref=e130]:
            - generic [ref=e131]:
              - heading "Beneficiary profile" [level=3] [ref=e132]
              - paragraph [ref=e133]: View and manage beneficiaries.
            - generic [ref=e134]:
              - button "Back" [ref=e135] [cursor=pointer]
              - button "Revoke beneficiary" [disabled] [ref=e136]
          - paragraph [ref=e138]: Too many requests — please try again in 50 seconds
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
  19 |         await expect(page.getByRole('heading', { name: 'Beneficiaries' }).first()).toBeVisible();
  20 |     
  21 |     });
  22 | 
  23 |     test('Verify user can add a beneficiary successfully @smoke', async ({ page }) => {
  24 | 
  25 |         await page.getByRole('button', { name: 'Add beneficiary'}).click();
  26 | 
  27 |         const email = `tc${Date.now()}@yopmail.com`;
  28 | 
  29 |         const emailField = page.getByRole('textbox', { name: 'Email*' });
  30 | 
  31 |         await expect(emailField).toBeVisible();
  32 |         await expect(emailField).toBeEditable();
  33 | 
  34 |         await emailField.click();
  35 |         await emailField.fill(email);
  36 | 
  37 |         await expect(emailField).toHaveValue(email);
  38 | 
  39 |         await page.getByRole('button', { name: 'Send invite' }).click();
  40 | 
  41 |         await expect(page.getByText(`Invitation successfully sent to ${email}`)).toBeVisible();
  42 |     
  43 |     });
  44 | 
  45 |     test('Verify user can view beneficiary details @smoke', async ({ page }) => {
  46 | 
  47 |             // Open the first beneficiary
  48 |             await page.getByRole('cell', { name: 'Test Case' }).click();
  49 | 
  50 |             // Verify navigation
  51 |             await expect(page).toHaveURL(/\/beneficiaries\/\d+$/);
  52 | 
  53 |             // Verify profile page loaded
  54 |             await expect(
  55 |                 page.getByRole('heading', { name: 'Beneficiary profile' })
  56 |             ).toBeVisible();
  57 | 
  58 |             await expect(page.getByText('Name')).toBeVisible();
  59 |             await expect(page.getByText('Email')).toBeVisible();
  60 |             await expect(page.getByText('Relationship')).toBeVisible();
  61 | 
  62 |     });
  63 | 
  64 | 
  65 |     test('Verify user can update beneficiary relationship @smoke', async({page}) => {
  66 |         await page.getByRole('cell', { name: 'Test Case' }).click();
> 67 |         await page.getByRole('button', { name: 'Update'}).click();
     |                                                           ^ Error: locator.click: Test timeout of 30000ms exceeded.
  68 |         await page.getByLabel('Relationship*').selectOption({ label: 'Brother' });
  69 |         await page.getByRole('button', { name: 'Update Relationship'}).click();
  70 | 
  71 |         await expect(page.getByText('Relationship Updated')).toBeVisible();
  72 | 
  73 |         await expect(
  74 |         page.getByText("The beneficiary's relationship has been successfully updated.")
  75 |         ).toBeVisible();
  76 | 
  77 | 
  78 |     });
  79 | });
```