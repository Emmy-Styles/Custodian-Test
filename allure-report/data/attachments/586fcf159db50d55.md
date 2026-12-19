# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: assets.spec.js >> Assets >> Verify user can delete asset @smoke
- Location: tests/assets.spec.js:75:6

# Error details

```
ReferenceError: assetTag is not defined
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
            - button "Refresh" [disabled] [ref=e127]:
              - img [ref=e128]
              - text: Refresh
        - generic [ref=e131]:
          - generic [ref=e132]:
            - paragraph [ref=e133]: Assets value
            - generic [ref=e134]: —
          - generic [ref=e135]:
            - paragraph [ref=e136]: Assets
            - generic [ref=e137]: 0 visible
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
                - row [ref=e155]:
                  - cell [ref=e156]
                  - cell [ref=e158]
                  - cell [ref=e160]
                  - cell [ref=e162]
                  - cell [ref=e164]
                - row [ref=e166]:
                  - cell [ref=e167]
                  - cell [ref=e169]
                  - cell [ref=e171]
                  - cell [ref=e173]
                  - cell [ref=e175]
                - row [ref=e177]:
                  - cell [ref=e178]
                  - cell [ref=e180]
                  - cell [ref=e182]
                  - cell [ref=e184]
                  - cell [ref=e186]
                - row [ref=e188]:
                  - cell [ref=e189]
                  - cell [ref=e191]
                  - cell [ref=e193]
                  - cell [ref=e195]
                  - cell [ref=e197]
                - row [ref=e199]:
                  - cell [ref=e200]
                  - cell [ref=e202]
                  - cell [ref=e204]
                  - cell [ref=e206]
                  - cell [ref=e208]
                - row [ref=e210]:
                  - cell [ref=e211]
                  - cell [ref=e213]
                  - cell [ref=e215]
                  - cell [ref=e217]
                  - cell [ref=e219]
                - row [ref=e221]:
                  - cell [ref=e222]
                  - cell [ref=e224]
                  - cell [ref=e226]
                  - cell [ref=e228]
                  - cell [ref=e230]
                - row [ref=e232]:
                  - cell [ref=e233]
                  - cell [ref=e235]
                  - cell [ref=e237]
                  - cell [ref=e239]
                  - cell [ref=e241]
            - generic [ref=e243]:
              - paragraph [ref=e244]: Showing 0-0 of 0 assets
              - generic [ref=e245]:
                - button "Previous" [disabled] [ref=e246]
                - generic [ref=e247]: Page 1 of 1
                - button "Next" [disabled] [ref=e248]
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
  34 |     async createAsset(asset) {
  35 | 
  36 |         const response = await this.request.post(
  37 |             `${process.env.API_BASE_URL}/api/v1/asset`,
  38 |             {
  39 |                 data: {
  40 |                     secret: process.env.ASSET_SECRET,
  41 |                     confirmSecret: process.env.ASSET_SECRET,
  42 |                     shareKeysWithCustodians: true,
  43 |                     numOfKeys: 4,
  44 |                     minNumOfKeys: 2,
  45 |                     protectFile: false,
> 46 |                     tag: assetTag,
     |                          ^ ReferenceError: assetTag is not defined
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