# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: assets.spec.js >> Assets >> Verify user can delete asset @smoke
- Location: tests/assets.spec.js:99:6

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
            - paragraph [ref=e95]: Testing Custodian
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
          - generic [ref=e122]:
            - heading "Add Custodian" [level=3] [ref=e124]:
              - img [ref=e125]
              - text: Add Custodian
            - generic [ref=e127]:
              - paragraph [ref=e128]: You need at least one custodian before creating an asset.
              - button "Add Custodian" [ref=e129] [cursor=pointer]:
                - img [ref=e130]
                - text: Add Custodian
          - paragraph [ref=e133]: Too many requests — please try again in 44 seconds
```

# Test source

```ts
  3   | const DashboardPage = require('../Pages/DashboardPage');
  4   | 
  5   | test.describe('Assets', () => {
  6   | 
  7   |     test.beforeEach(async ({page}) => {
  8   |         
  9   |         const dashboardPage = new DashboardPage(page);
  10  | 
  11  |         await dashboardPage.goToAssets();
  12  | 
  13  |     });
  14  | 
  15  |    test('Verify user can navigate to the Assets page @smoke', async ({ page }) => {
  16  | 
  17  |         await expect(page).toHaveURL(`${process.env.BASE_URL}app/assets`);
  18  | 
  19  |         await expect(page.getByRole('heading', { name: 'Assets' }).first()).toBeVisible();
  20  | 
  21  |     });
  22  | 
  23  |     test('Verify user can create an asset @smoke', async ({ page }) => {
  24  | 
  25  |         await page.getByRole('button', { name: 'Add asset'}).click();
  26  | 
  27  |         await page.getByRole('textbox', { name: 'Asset tag' }).fill(process.env.ASSET_TAG);
  28  | 
  29  |         await page.getByLabel('Asset type').selectOption({ label: 'Stocks' });
  30  | 
  31  |         await page.getByRole('spinbutton', { name: 'Estimated value' }).fill('100000');
  32  | 
  33  |         await page.getByLabel('Beneficiary').selectOption({ label: 'Test Case'});
  34  | 
  35  |         await page.getByRole('textbox', { name: 'Secret', exact: true }).fill(process.env.ASSET_SECRET);
  36  | 
  37  |         await page.getByRole('textbox', { name: 'Confirm secret' }).fill(process.env.ASSET_SECRET);
  38  | 
  39  |         await page.getByRole('textbox', { name: 'Notes' }).fill(process.env.ASSET_DETAILS);
  40  | 
  41  |         await page.getByRole('button', { name: 'Create asset'}).click();
  42  | 
  43  |         await expect(page.getByRole('cell', { name: process.env.ASSET_TAG })).toBeVisible();
  44  | 
  45  |         await page.getByText(process.env.ASSET_TAG).click();
  46  | 
  47  |         page.once('dialog', async dialog => {
  48  |             expect(dialog.message()).toBe('Delete this asset? This cannot be undone.');
  49  |             await dialog.accept();
  50  |         });
  51  | 
  52  |         await page.getByRole('button', { name: 'Delete asset'}).click();
  53  | 
  54  |     });
  55  | 
  56  | 
  57  |     test('Verify user can view asset details @smoke', async ({ page }) => {
  58  | 
  59  |         await page.getByRole('button', { name: 'Add asset'}).click();
  60  | 
  61  |         await page.getByRole('textbox', { name: 'Asset tag' }).fill(process.env.ASSET_TAG);
  62  | 
  63  |         await page.getByLabel('Asset type').selectOption({ label: 'Stocks' });
  64  | 
  65  |         await page.getByRole('spinbutton', { name: 'Estimated value' }).fill('100000');
  66  | 
  67  |         await page.getByLabel('Beneficiary').selectOption({ label: 'Test Case'});
  68  | 
  69  |         await page.getByRole('textbox', { name: 'Secret', exact: true }).fill(process.env.ASSET_SECRET);
  70  | 
  71  |         await page.getByRole('textbox', { name: 'Confirm secret' }).fill(process.env.ASSET_SECRET);
  72  | 
  73  |         await page.getByRole('textbox', { name: 'Notes' }).fill(process.env.ASSET_DETAILS);
  74  | 
  75  |         await page.getByRole('button', { name: 'Create asset'}).click();
  76  | 
  77  |         await page.getByText(process.env.ASSET_TAG).click();
  78  | 
  79  |         await page.getByRole('button', { name: 'View or Edit Details'}).click();
  80  | 
  81  |         await page.getByPlaceholder('Enter your secret').fill(process.env.ASSET_SECRET);
  82  | 
  83  |         await page.getByRole('button', { name: 'Unlock'}).click();
  84  | 
  85  |         await expect(
  86  |             page.getByText("decrypted successfully")
  87  |         ).toBeVisible(); 
  88  | 
  89  |         page.once('dialog', async dialog => {
  90  |             expect(dialog.message()).toBe('Delete this asset? This cannot be undone.');
  91  |             await dialog.accept();
  92  |         });
  93  | 
  94  |         await page.getByRole('button', { name: 'Delete asset'}).click();
  95  | 
  96  |     });
  97  | 
  98  | 
  99  |      test('Verify user can delete asset @smoke', async ({ page }) => {
  100 | 
  101 |         await page.getByRole('button', { name: 'Add asset'}).click();
  102 | 
> 103 |         await page.getByRole('textbox', { name: 'Asset tag' }).fill(process.env.ASSET_TAG);
      |                                                                ^ Error: locator.fill: Test timeout of 30000ms exceeded.
  104 | 
  105 |         await page.getByLabel('Asset type').selectOption({ label: 'Stocks' });
  106 | 
  107 |         await page.getByRole('spinbutton', { name: 'Estimated value' }).fill('100000');
  108 | 
  109 |         await page.getByLabel('Beneficiary').selectOption({ label: 'Test Case'});
  110 | 
  111 |         await page.getByRole('textbox', { name: 'Secret', exact: true }).fill(process.env.ASSET_SECRET);
  112 | 
  113 |         await page.getByRole('textbox', { name: 'Confirm secret' }).fill(process.env.ASSET_SECRET);
  114 | 
  115 |         await page.getByRole('textbox', { name: 'Notes' }).fill(process.env.ASSET_DETAILS);
  116 | 
  117 |         await page.getByRole('button', { name: 'Create asset'}).click();
  118 | 
  119 |         await expect(page.getByRole('cell', { name: process.env.ASSET_TAG })).toBeVisible();
  120 |         
  121 |         await page.getByText(process.env.ASSET_TAG).click();
  122 | 
  123 |         page.once('dialog', async dialog => {
  124 |             expect(dialog.message()).toBe('Delete this asset? This cannot be undone.');
  125 |             await dialog.accept();
  126 |         });
  127 | 
  128 |         await page.getByRole('button', { name: 'Delete asset'}).click();
  129 | 
  130 |         await expect(
  131 |             page.getByText('Asset deleted successfully')
  132 |         ).toBeVisible();
  133 | 
  134 |         await expect(page).toHaveURL(`${process.env.BASE_URL}app/assets`);
  135 | 
  136 |         await expect(page.getByRole('cell', { name: process.env.ASSET_TAG })).toHaveCount(0);
  137 | 
  138 | 
  139 | 
  140 |     });
  141 | 
  142 |   
  143 | 
  144 | 
  145 | });
```