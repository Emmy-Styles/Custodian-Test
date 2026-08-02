# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: assets.spec.js >> Assets >> Verify user can view asset details @smoke
- Location: tests/assets.spec.js:52:5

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
                - generic [ref=e18]: Overview
            - listitem [ref=e19]:
              - button "Assets" [active] [ref=e20] [cursor=pointer]:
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
        - heading "Assets" [level=1] [ref=e107]
        - button [ref=e109] [cursor=pointer]:
          - img [ref=e110]
    - main [ref=e113]:
      - generic [ref=e114]:
        - generic [ref=e116]:
          - generic [ref=e117]:
            - heading "Assets" [level=1] [ref=e118]
            - paragraph [ref=e119]: View assets, update assets and manage distribution of assets to beneficiaries.
          - generic [ref=e120]:
            - button "Add asset" [ref=e121] [cursor=pointer]:
              - img [ref=e123]
              - text: Add asset
            - button "Refresh" [ref=e124] [cursor=pointer]:
              - img [ref=e126]
              - text: Refresh
        - generic [ref=e131]:
          - generic [ref=e132]:
            - paragraph [ref=e133]: Assets value
            - generic [ref=e134]: $410,000.00
          - generic [ref=e135]:
            - paragraph [ref=e136]: Assets
            - generic [ref=e137]: 4 total · Page 1
        - generic [ref=e138]:
          - generic [ref=e140]:
            - heading "Asset List" [level=3] [ref=e141]
            - paragraph [ref=e142]: View assets, update information or manage asset beneficiaries.
          - generic [ref=e143]:
            - table [ref=e146]:
              - rowgroup [ref=e147]:
                - row "Asset Value Currency Beneficiaries Updated" [ref=e148]:
                  - columnheader "Asset" [ref=e149]
                  - columnheader "Value" [ref=e150]
                  - columnheader "Currency" [ref=e151]
                  - columnheader "Beneficiaries" [ref=e152]
                  - columnheader "Updated" [ref=e153]
              - rowgroup [ref=e154]:
                - row "Trust Wallet Crypto $200,000.00 USD — July 24, 2026" [ref=e155] [cursor=pointer]:
                  - cell "Trust Wallet Crypto" [ref=e156]:
                    - generic [ref=e157]:
                      - generic [ref=e158]: Trust Wallet
                      - generic [ref=e159]: Crypto
                  - cell "$200,000.00" [ref=e160]
                  - cell "USD" [ref=e161]
                  - cell "—" [ref=e162]
                  - cell "July 24, 2026" [ref=e163]
                - row "Offshore Acc Fiat $100,000.00 USD — July 24, 2026" [ref=e164] [cursor=pointer]:
                  - cell "Offshore Acc Fiat" [ref=e165]:
                    - generic [ref=e166]:
                      - generic [ref=e167]: Offshore Acc
                      - generic [ref=e168]: Fiat
                  - cell "$100,000.00" [ref=e169]
                  - cell "USD" [ref=e170]
                  - cell "—" [ref=e171]
                  - cell "July 24, 2026" [ref=e172]
                - row "Offshore Acc Fiat $100,000.00 USD Paul Ogbu July 19, 2026" [ref=e173] [cursor=pointer]:
                  - cell "Offshore Acc Fiat" [ref=e174]:
                    - generic [ref=e175]:
                      - generic [ref=e176]: Offshore Acc
                      - generic [ref=e177]: Fiat
                  - cell "$100,000.00" [ref=e178]
                  - cell "USD" [ref=e179]
                  - cell "Paul Ogbu" [ref=e180]
                  - cell "July 19, 2026" [ref=e181]
                - row "Trust Wallet Crypto $10,000.00 USD Test Case July 22, 2026" [ref=e182] [cursor=pointer]:
                  - cell "Trust Wallet Crypto" [ref=e183]:
                    - generic [ref=e184]:
                      - generic [ref=e185]: Trust Wallet
                      - generic [ref=e186]: Crypto
                  - cell "$10,000.00" [ref=e187]
                  - cell "USD" [ref=e188]
                  - cell "Test Case" [ref=e189]
                  - cell "July 22, 2026" [ref=e190]
            - generic [ref=e191]:
              - paragraph [ref=e192]: Showing 1-4 of 4 assets
              - generic [ref=e193]:
                - button "Previous" [disabled] [ref=e194]
                - generic [ref=e195]: Page 1 of 1
                - button "Next" [disabled] [ref=e196]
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
> 54 |         await page.getByText(process.env.ASSET_TAG).click();
     |                                                     ^ Error: locator.click: Test timeout of 30000ms exceeded.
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