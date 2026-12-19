# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: assets.spec.js >> Assets >> Verify user can delete asset @smoke
- Location: tests/assets.spec.js:75:6

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: apiRequestContext.post: Request context disposed.
Call log:
  - → POST https://custodianapitest.izypro.xyz/api/v1/asset
    - user-agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/149.0.7827.55 Safari/537.36
    - accept: */*
    - accept-encoding: gzip,deflate,br
    - content-type: application/json
    - content-length: 346
    - cookie: X-Custodian-Token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJhY3RpdmVTdWJzY3JpcHRpb24iOnRydWUsImVtYWlsIjoidGVzdGluZ2NzdGRAeW9wbWFpbC5jb20iLCJleHAiOjE3ODg5NDcwNDAsImZpcnN0bmFtZSI6IlRlc3RpbmciLCJsYXN0bmFtZSI6IkN1c3RvZGlhbiIsInVzZXJJZCI6IjAxOWY2YTA0LTY1YzgtNzk0MC1hMDE1LTY0NjhhYThiOTE0YSIsInVzZXJSb2xlIjoxLCJ1c2VyUm9sZUlkIjozfQ.iFSCSH_fSp0lN69Yc7oknNbdHarKkV7I2Pys-a83tnM; X-Custodian-Refresh-Token=019f6a04-65c8-7940-a015-6468aa8b914a:1AOTadieg6Z6iPtoteznvEOAQAX9FhNiexqT7UTCgIYAxv5seTsJhVoKzHq3FJS4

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
            - generic [ref=e137]: $310,000.00
          - generic [ref=e138]:
            - paragraph [ref=e139]: Assets
            - generic [ref=e140]: 4 total · Page 1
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
                - row "TS-1788946145065 Stocks $100,000.00 USD Test Case September 9, 2026" [ref=e158] [cursor=pointer]:
                  - cell "TS-1788946145065 Stocks" [ref=e159]:
                    - generic [ref=e160]:
                      - generic [ref=e161]: TS-1788946145065
                      - generic [ref=e162]: Stocks
                  - cell "$100,000.00" [ref=e163]
                  - cell "USD" [ref=e164]
                  - cell "Test Case" [ref=e165]
                  - cell "September 9, 2026" [ref=e166]
                - row "TS-1788943006257 Stocks $100,000.00 USD Test Case September 9, 2026" [ref=e167] [cursor=pointer]:
                  - cell "TS-1788943006257 Stocks" [ref=e168]:
                    - generic [ref=e169]:
                      - generic [ref=e170]: TS-1788943006257
                      - generic [ref=e171]: Stocks
                  - cell "$100,000.00" [ref=e172]
                  - cell "USD" [ref=e173]
                  - cell "Test Case" [ref=e174]
                  - cell "September 9, 2026" [ref=e175]
                - row "Offshore Acc Fiat $100,000.00 USD Paul Ogbu August 1, 2026" [ref=e176] [cursor=pointer]:
                  - cell "Offshore Acc Fiat" [ref=e177]:
                    - generic [ref=e178]:
                      - generic [ref=e179]: Offshore Acc
                      - generic [ref=e180]: Fiat
                  - cell "$100,000.00" [ref=e181]
                  - cell "USD" [ref=e182]
                  - cell "Paul Ogbu" [ref=e183]
                  - cell "August 1, 2026" [ref=e184]
                - row "Trust Wallet Crypto $10,000.00 USD Test Case August 1, 2026" [ref=e185] [cursor=pointer]:
                  - cell "Trust Wallet Crypto" [ref=e186]:
                    - generic [ref=e187]:
                      - generic [ref=e188]: Trust Wallet
                      - generic [ref=e189]: Crypto
                  - cell "$10,000.00" [ref=e190]
                  - cell "USD" [ref=e191]
                  - cell "Test Case" [ref=e192]
                  - cell "August 1, 2026" [ref=e193]
            - generic [ref=e194]:
              - paragraph [ref=e195]: Showing 1-4 of 4 assets
              - generic [ref=e196]:
                - button "Previous" [disabled] [ref=e197]
                - generic [ref=e198]: Page 1 of 1
                - button "Next" [disabled] [ref=e199]
```

# Test source

```ts
  1  | class AssetApi {
  2  |     constructor(request) {
  3  |         this.request = request;
  4  |     }
  5  | 
  6  |     async getAssetIdByTag(tag) {
  7  | 
  8  |         const response = await this.request.get(
  9  |             `${process.env.API_BASE_URL}/api/v1/asset?page=1&page_size=20`
  10 |         );
  11 | 
  12 |         const body = await response.json();
  13 | 
  14 |         const asset = body.Data.data.find(
  15 |             asset => asset.Tag === tag
  16 |         );
  17 | 
  18 |         if (!asset) {
  19 |             throw new Error(`Asset with tag "${tag}" was not found.`);
  20 |         }
  21 | 
  22 |         return asset.Id;
  23 |     }
  24 | 
  25 |     async deleteAsset(assetId) {
  26 | 
  27 |         const response = await this.request.delete(
  28 |             `${process.env.API_BASE_URL}/api/v1/asset/${assetId}`
  29 |         );
  30 | 
  31 |         return response;
  32 |     }
  33 | 
  34 |     async createAsset(assetTag) {
  35 | 
> 36 |         const response = await this.request.post(
     |                                             ^ Error: apiRequestContext.post: Request context disposed.
  37 |             `${process.env.API_BASE_URL}/api/v1/asset`,
  38 |             {
  39 |                 data: {
  40 |                     secret: process.env.ASSET_SECRET,
  41 |                     confirmSecret: process.env.ASSET_SECRET,
  42 |                     shareKeysWithCustodians: true,
  43 |                     numOfKeys: 4,
  44 |                     minNumOfKeys: 2,
  45 |                     protectFile: false,
  46 |                     tag: assetTag,
  47 |                     type: 3,
  48 |                     beneficiaryId: 42,
  49 |                     value: 100000,
  50 |                     details: process.env.ASSET_DETAILS
  51 |                 }
  52 |             }
  53 |         );
  54 | 
  55 |         if (!response.ok()) {
  56 |             throw new Error(`Failed to create asset. Status: ${response.status()}`);
  57 |         }
  58 | 
  59 |         return response;
  60 |     }
  61 | }
  62 | 
  63 | module.exports = AssetApi;
```