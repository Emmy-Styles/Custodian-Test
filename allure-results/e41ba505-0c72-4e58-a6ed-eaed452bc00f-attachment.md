# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: assets.spec.js >> Assets >> Verify user can delete asset @smoke
- Location: tests/assets.spec.js:99:6

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('cell', { name: 'TESLA STOCKS' })
Expected: visible
Error: strict mode violation: getByRole('cell', { name: 'TESLA STOCKS' }) resolved to 5 elements:
    1) <td class="px-4 py-4 text-left text-sm font-semibold text-slate-100">…</td> aka getByRole('cell', { name: 'TESLA STOCKS Stocks' }).first()
    2) <td class="px-4 py-4 text-left text-sm font-semibold text-slate-100">…</td> aka getByRole('cell', { name: 'TESLA STOCKS Stocks' }).nth(1)
    3) <td class="px-4 py-4 text-left text-sm font-semibold text-slate-100">…</td> aka getByRole('cell', { name: 'TESLA STOCKS Stocks' }).nth(2)
    4) <td class="px-4 py-4 text-left text-sm font-semibold text-slate-100">…</td> aka getByRole('cell', { name: 'TESLA STOCKS Stocks' }).nth(3)
    5) <td class="px-4 py-4 text-left text-sm font-semibold text-slate-100">…</td> aka getByRole('cell', { name: 'TESLA STOCKS Stocks' }).nth(4)

Call log:
  - Expect "toBeVisible" with timeout 5000ms
  - waiting for getByRole('cell', { name: 'TESLA STOCKS' })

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
            - button "Filters" [ref=e124] [cursor=pointer]:
              - img [ref=e126]
              - text: Filters
            - button "Refresh" [ref=e127] [cursor=pointer]:
              - img [ref=e129]
              - text: Refresh
        - generic [ref=e134]:
          - generic [ref=e135]:
            - paragraph [ref=e136]: Assets value
            - generic [ref=e137]: $910,000.00
          - generic [ref=e138]:
            - paragraph [ref=e139]: Assets
            - generic [ref=e140]: 9 total · Page 1
        - generic [ref=e141]:
          - generic [ref=e143]:
            - heading "Asset List" [level=3] [ref=e144]
            - paragraph [ref=e145]: View assets, update information or manage asset beneficiaries.
          - generic [ref=e146]:
            - table [ref=e149]:
              - rowgroup [ref=e150]:
                - row "Asset Value Currency Beneficiaries Updated" [ref=e151]:
                  - columnheader "Asset" [ref=e152]
                  - columnheader "Value" [ref=e153]
                  - columnheader "Currency" [ref=e154]
                  - columnheader "Beneficiaries" [ref=e155]
                  - columnheader "Updated" [ref=e156]
              - rowgroup [ref=e157]:
                - row "TESLA STOCKS Stocks $100,000.00 USD Test Case July 31, 2026" [ref=e158] [cursor=pointer]:
                  - cell "TESLA STOCKS Stocks" [ref=e159]:
                    - generic [ref=e160]:
                      - generic [ref=e161]: TESLA STOCKS
                      - generic [ref=e162]: Stocks
                  - cell "$100,000.00" [ref=e163]
                  - cell "USD" [ref=e164]
                  - cell "Test Case" [ref=e165]
                  - cell "July 31, 2026" [ref=e166]
                - row "TESLA STOCKS Stocks $100,000.00 USD Test Case July 31, 2026" [ref=e167] [cursor=pointer]:
                  - cell "TESLA STOCKS Stocks" [ref=e168]:
                    - generic [ref=e169]:
                      - generic [ref=e170]: TESLA STOCKS
                      - generic [ref=e171]: Stocks
                  - cell "$100,000.00" [ref=e172]
                  - cell "USD" [ref=e173]
                  - cell "Test Case" [ref=e174]
                  - cell "July 31, 2026" [ref=e175]
                - row "TESLA STOCKS Stocks $100,000.00 USD Test Case July 31, 2026" [ref=e176] [cursor=pointer]:
                  - cell "TESLA STOCKS Stocks" [ref=e177]:
                    - generic [ref=e178]:
                      - generic [ref=e179]: TESLA STOCKS
                      - generic [ref=e180]: Stocks
                  - cell "$100,000.00" [ref=e181]
                  - cell "USD" [ref=e182]
                  - cell "Test Case" [ref=e183]
                  - cell "July 31, 2026" [ref=e184]
                - row "TESLA STOCKS Stocks $100,000.00 USD Test Case July 31, 2026" [ref=e185] [cursor=pointer]:
                  - cell "TESLA STOCKS Stocks" [ref=e186]:
                    - generic [ref=e187]:
                      - generic [ref=e188]: TESLA STOCKS
                      - generic [ref=e189]: Stocks
                  - cell "$100,000.00" [ref=e190]
                  - cell "USD" [ref=e191]
                  - cell "Test Case" [ref=e192]
                  - cell "July 31, 2026" [ref=e193]
                - row "TESLA STOCKS Stocks $100,000.00 USD Test Case July 31, 2026" [ref=e194] [cursor=pointer]:
                  - cell "TESLA STOCKS Stocks" [ref=e195]:
                    - generic [ref=e196]:
                      - generic [ref=e197]: TESLA STOCKS
                      - generic [ref=e198]: Stocks
                  - cell "$100,000.00" [ref=e199]
                  - cell "USD" [ref=e200]
                  - cell "Test Case" [ref=e201]
                  - cell "July 31, 2026" [ref=e202]
                - row "Trust Wallet Crypto $200,000.00 USD — July 24, 2026" [ref=e203] [cursor=pointer]:
                  - cell "Trust Wallet Crypto" [ref=e204]:
                    - generic [ref=e205]:
                      - generic [ref=e206]: Trust Wallet
                      - generic [ref=e207]: Crypto
                  - cell "$200,000.00" [ref=e208]
                  - cell "USD" [ref=e209]
                  - cell "—" [ref=e210]
                  - cell "July 24, 2026" [ref=e211]
                - row "Offshore Acc Fiat $100,000.00 USD — July 24, 2026" [ref=e212] [cursor=pointer]:
                  - cell "Offshore Acc Fiat" [ref=e213]:
                    - generic [ref=e214]:
                      - generic [ref=e215]: Offshore Acc
                      - generic [ref=e216]: Fiat
                  - cell "$100,000.00" [ref=e217]
                  - cell "USD" [ref=e218]
                  - cell "—" [ref=e219]
                  - cell "July 24, 2026" [ref=e220]
                - row "Offshore Acc Fiat $100,000.00 USD Paul Ogbu July 19, 2026" [ref=e221] [cursor=pointer]:
                  - cell "Offshore Acc Fiat" [ref=e222]:
                    - generic [ref=e223]:
                      - generic [ref=e224]: Offshore Acc
                      - generic [ref=e225]: Fiat
                  - cell "$100,000.00" [ref=e226]
                  - cell "USD" [ref=e227]
                  - cell "Paul Ogbu" [ref=e228]
                  - cell "July 19, 2026" [ref=e229]
                - row "Trust Wallet Crypto $10,000.00 USD Test Case July 22, 2026" [ref=e230] [cursor=pointer]:
                  - cell "Trust Wallet Crypto" [ref=e231]:
                    - generic [ref=e232]:
                      - generic [ref=e233]: Trust Wallet
                      - generic [ref=e234]: Crypto
                  - cell "$10,000.00" [ref=e235]
                  - cell "USD" [ref=e236]
                  - cell "Test Case" [ref=e237]
                  - cell "July 22, 2026" [ref=e238]
            - generic [ref=e239]:
              - paragraph [ref=e240]: Showing 1-9 of 9 assets
              - generic [ref=e241]:
                - button "Previous" [disabled] [ref=e242]
                - generic [ref=e243]: Page 1 of 1
                - button "Next" [disabled] [ref=e244]
```

# Test source

```ts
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
  77  |         await page.getByText(process.env.ASSET_TAG).first().click();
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
  103 |         await page.getByRole('textbox', { name: 'Asset tag' }).fill(process.env.ASSET_TAG);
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
> 119 |         await expect(page.getByRole('cell', { name: process.env.ASSET_TAG })).toBeVisible();
      |                                                                               ^ Error: expect(locator).toBeVisible() failed
  120 |         
  121 |         await page.getByText(process.env.ASSET_TAG).first().click();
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