# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: assets.spec.js >> Assets >> Verify user can delete asset @smoke
- Location: tests/assets.spec.js:69:6

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for getByText('TESLA STOCKS')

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
              - button "Assets" [active] [ref=e23] [cursor=pointer]:
                - img [ref=e25]
                - generic [ref=e28]: Assets
            - listitem [ref=e29]:
              - button "Invitations" [ref=e30] [cursor=pointer]:
                - img [ref=e32]
                - generic [ref=e35]: Invitations
            - listitem [ref=e36]:
              - button "Custodians" [ref=e37] [cursor=pointer]:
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
        - heading "Assets" [level=1] [ref=e116]
        - button [ref=e118] [cursor=pointer]:
          - img [ref=e119]
    - main [ref=e122]:
      - generic [ref=e123]:
        - generic [ref=e125]:
          - generic [ref=e126]:
            - heading "Assets" [level=1] [ref=e127]
            - paragraph [ref=e128]: View assets, update assets and manage distribution of assets to beneficiaries.
          - generic [ref=e129]:
            - button "Add asset" [ref=e130] [cursor=pointer]:
              - img [ref=e132]
              - text: Add asset
            - button "Refresh" [ref=e135] [cursor=pointer]:
              - img [ref=e137]
              - text: Refresh
        - generic [ref=e142]:
          - generic [ref=e143]:
            - paragraph [ref=e144]: Assets value
            - generic [ref=e145]: $410,000.00
          - generic [ref=e146]:
            - paragraph [ref=e147]: Assets
            - generic [ref=e148]: 4 total · Page 1
        - generic [ref=e149]:
          - generic [ref=e151]:
            - heading "Asset List" [level=3] [ref=e152]
            - paragraph [ref=e153]: View assets, update information or manage asset beneficiaries.
          - generic [ref=e154]:
            - table [ref=e157]:
              - rowgroup [ref=e158]:
                - row "Asset Value Currency Beneficiaries Updated" [ref=e159]:
                  - columnheader "Asset" [ref=e160]
                  - columnheader "Value" [ref=e161]
                  - columnheader "Currency" [ref=e162]
                  - columnheader "Beneficiaries" [ref=e163]
                  - columnheader "Updated" [ref=e164]
              - rowgroup [ref=e165]:
                - row "Trust Wallet Crypto $200,000.00 USD — July 24, 2026" [ref=e166] [cursor=pointer]:
                  - cell "Trust Wallet Crypto" [ref=e167]:
                    - generic [ref=e168]:
                      - generic [ref=e169]: Trust Wallet
                      - generic [ref=e170]: Crypto
                  - cell "$200,000.00" [ref=e171]
                  - cell "USD" [ref=e172]
                  - cell "—" [ref=e173]
                  - cell "July 24, 2026" [ref=e174]
                - row "Offshore Acc Fiat $100,000.00 USD — July 24, 2026" [ref=e175] [cursor=pointer]:
                  - cell "Offshore Acc Fiat" [ref=e176]:
                    - generic [ref=e177]:
                      - generic [ref=e178]: Offshore Acc
                      - generic [ref=e179]: Fiat
                  - cell "$100,000.00" [ref=e180]
                  - cell "USD" [ref=e181]
                  - cell "—" [ref=e182]
                  - cell "July 24, 2026" [ref=e183]
                - row "Offshore Acc Fiat $100,000.00 USD Paul Ogbu July 19, 2026" [ref=e184] [cursor=pointer]:
                  - cell "Offshore Acc Fiat" [ref=e185]:
                    - generic [ref=e186]:
                      - generic [ref=e187]: Offshore Acc
                      - generic [ref=e188]: Fiat
                  - cell "$100,000.00" [ref=e189]
                  - cell "USD" [ref=e190]
                  - cell "Paul Ogbu" [ref=e191]
                  - cell "July 19, 2026" [ref=e192]
                - row "Trust Wallet Crypto $10,000.00 USD Test Case July 22, 2026" [ref=e193] [cursor=pointer]:
                  - cell "Trust Wallet Crypto" [ref=e194]:
                    - generic [ref=e195]:
                      - generic [ref=e196]: Trust Wallet
                      - generic [ref=e197]: Crypto
                  - cell "$10,000.00" [ref=e198]
                  - cell "USD" [ref=e199]
                  - cell "Test Case" [ref=e200]
                  - cell "July 22, 2026" [ref=e201]
            - generic [ref=e202]:
              - paragraph [ref=e203]: Showing 1-4 of 4 assets
              - generic [ref=e204]:
                - button "Previous" [disabled] [ref=e205]
                - generic [ref=e206]: Page 1 of 1
                - button "Next" [disabled] [ref=e207]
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
  31 |         await page.getByRole('textbox', { name: 'Asset tag' }).fill(process.env.ASSET_TAG);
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
> 71 |         await page.getByText(process.env.ASSET_TAG).click();
     |                                                     ^ Error: locator.click: Test timeout of 30000ms exceeded.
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