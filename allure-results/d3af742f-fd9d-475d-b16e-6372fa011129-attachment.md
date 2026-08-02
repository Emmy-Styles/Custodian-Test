# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: assets.spec.js >> Assets >> Verify user can create an asset @smoke
- Location: tests/assets.spec.js:27:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.fill: Test timeout of 30000ms exceeded.
Call log:
  - waiting for getByRole('textbox', { name: 'Asset tag' })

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
        - heading "New Asset" [level=1] [ref=e107]
        - button [ref=e109] [cursor=pointer]:
          - img [ref=e110]
    - main [ref=e113]:
      - generic [ref=e114]:
        - generic [ref=e115] [cursor=pointer]:
          - img [ref=e116]
          - paragraph [ref=e118]: Back
        - heading "Create Asset" [level=1] [ref=e119]
        - generic [ref=e120]:
          - generic [ref=e121]:
            - generic [ref=e122]:
              - heading "Add Beneficiary" [level=3] [ref=e124]:
                - img [ref=e125]
                - text: Add Beneficiary
              - generic [ref=e127]:
                - paragraph [ref=e128]: You need at least one beneficiary before creating an asset.
                - button "Add Beneficiary" [ref=e129] [cursor=pointer]:
                  - img [ref=e130]
                  - text: Add Beneficiary
            - generic [ref=e135]:
              - heading "Add Custodian" [level=3] [ref=e137]:
                - img [ref=e138]
                - text: Add Custodian
              - generic [ref=e140]:
                - paragraph [ref=e141]: You need at least one custodian before creating an asset.
                - button "Add Custodian" [ref=e142] [cursor=pointer]:
                  - img [ref=e143]
                  - text: Add Custodian
          - paragraph [ref=e146]: Too many requests — please try again in 54 seconds
          - paragraph [ref=e147]: Too many requests — please try again in 54 seconds
```

# Test source

```ts
  1  | const {test, expect } = require('@playwright/test');
  2  | const SignInPage = require('../Pages/SignInPage');
  3  | const DashboardPage = require('../Pages/DashboardPage');
  4  | 
  5  | test.describe('Assets', () => {
  6  | 
  7  |     test.beforeEach(async ({page}) => {
  8  | 
  9  |         const signInPage = new SignInPage(page);
  10 |         const dashboardPage = new DashboardPage(page);
  11 | 
  12 |         await signInPage.goto();
  13 |         await signInPage.signIn();
  14 | 
  15 |         await dashboardPage.goToAssets();
  16 | 
  17 |     });
  18 | 
  19 |    test('Verify user can navigate to the Assets page @smoke', async ({ page }) => {
  20 | 
  21 |         await expect(page).toHaveURL(`${process.env.BASE_URL}app/assets`);
  22 | 
  23 |         await expect(page.getByRole('heading', { name: 'Assets' })).toBeVisible();
  24 | 
  25 |     });
  26 | 
  27 |     test('Verify user can create an asset @smoke', async ({ page }) => {
  28 | 
  29 |         await page.getByRole('button', { name: 'Add asset'}).click();
  30 | 
> 31 |         await page.getByRole('textbox', { name: 'Asset tag' }).fill(process.env.ASSET_TAG);
     |                                                                ^ Error: locator.fill: Test timeout of 30000ms exceeded.
  32 | 
  33 |         await page.getByLabel('Asset type').selectOption({ label: 'Stocks' });
  34 | 
  35 |         await page.getByRole('spinbutton', { name: 'Estimated value' }).fill('100000');
  36 | 
  37 |         await page.getByLabel('Beneficiary').selectOption({ label: 'Test Case'});
  38 | 
  39 |         await page.getByRole('textbox', { name: 'Secret', exact: true }).fill(process.env.ASSET_SECRET);
  40 | 
  41 |         await page.getByRole('textbox', { name: 'Confirm secret' }).fill(process.env.ASSET_SECRET);
  42 | 
  43 |         await page.getByRole('textbox', { name: 'Notes' }).fill(process.env.ASSET_DETAILS);
  44 | 
  45 |         await page.getByRole('button', { name: 'Create asset'}).click();
  46 | 
  47 |         await expect(page.getByRole('cell', { name: process.env.ASSET_TAG })).toBeVisible();
  48 | 
  49 |     });
  50 | 
  51 | 
  52 |     test('Verify user can view asset details @smoke', async ({ page }) => {
  53 | 
  54 |         await page.getByText(process.env.ASSET_TAG).click();
  55 | 
  56 |         await page.getByRole('button', { name: 'View or Edit Details'}).click();
  57 | 
  58 |         await page.getByPlaceholder('Enter your secret').fill(process.env.ASSET_SECRET);
  59 | 
  60 |         await page.getByRole('button', { name: 'Unlock'}).click();
  61 | 
  62 |         await expect(
  63 |             page.getByText("decrypted successfully")
  64 |         ).toBeVisible(); 
  65 | 
  66 |     });
  67 | 
  68 | 
  69 |      test('Verify user can delete asset @smoke', async ({ page }) => {
  70 |         
  71 |         await page.getByText(process.env.ASSET_TAG).click();
  72 | 
  73 |         page.once('dialog', async dialog => {
  74 |             expect(dialog.message()).toBe('Delete this asset? This cannot be undone.');
  75 |             await dialog.accept();
  76 |         });
  77 | 
  78 |         await page.getByRole('button', { name: 'Delete asset'}).click();
  79 | 
  80 |         await expect(
  81 |             page.getByText('Asset deleted successfully')
  82 |         ).toBeVisible();
  83 | 
  84 |         await expect(page).toHaveURL(`${process.env.BASE_URL}app/assets`);
  85 | 
  86 |         await expect(page.getByRole('cell', { name: process.env.ASSET_TAG })).toHaveCount(0);
  87 | 
  88 | 
  89 | 
  90 |     });
  91 | 
  92 |   
  93 | 
  94 | 
  95 | });
```