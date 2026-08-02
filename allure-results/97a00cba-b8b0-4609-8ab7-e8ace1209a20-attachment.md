# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: authentication.spec.js >> Authentication >> Verify user can sign in with valid credentials @smoke
- Location: tests/authentication.spec.js:7:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('.driver-popover-close-btn')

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
        - heading "Home" [level=1] [ref=e107]
        - button [ref=e109] [cursor=pointer]:
          - img [ref=e110]
    - main [ref=e113]:
      - generic [ref=e114]:
        - generic [ref=e117]:
          - img [ref=e119]
          - generic [ref=e121]:
            - heading "Asset Secret Update Required" [level=3] [ref=e122]
            - paragraph [ref=e123]: Your asset secret needs to be updated. Changing it regenerates your custodian keys and shares them with your custodians again.
            - button "Review Security Settings" [ref=e124] [cursor=pointer]
        - generic [ref=e125]:
          - generic [ref=e126]:
            - paragraph [ref=e127]: Portfolio Overview
            - heading "Good evening, Testing." [level=1] [ref=e128]
            - paragraph [ref=e129]: Monitor assets, custodians, and beneficiaries from a single overview.
          - button "Export asset snapshot" [ref=e132] [cursor=pointer]:
            - img [ref=e133]
            - text: Export asset snapshot
        - generic [ref=e138]:
          - generic [ref=e139]:
            - generic [ref=e140]:
              - generic [ref=e141]:
                - generic [ref=e142]: Total assets
                - img [ref=e144]
              - generic [ref=e148]: "4"
              - generic [ref=e149]: Across 2 classes
            - generic [ref=e150]:
              - generic [ref=e151]:
                - generic [ref=e152]: Currencies
                - img [ref=e154]
              - generic [ref=e159]: "1"
              - generic [ref=e160]: USD
            - generic [ref=e161]:
              - generic [ref=e162]:
                - generic [ref=e163]: Custodians
                - img [ref=e165]
              - generic [ref=e168]: "1"
              - generic [ref=e169]: Trusted guardians
            - generic [ref=e170]:
              - generic [ref=e171]:
                - generic [ref=e172]: Beneficiaries
                - img [ref=e174]
              - generic [ref=e179]: "2"
              - generic [ref=e180]: Named recipients
          - generic [ref=e181]:
            - generic [ref=e182]:
              - generic [ref=e183]:
                - generic [ref=e184]:
                  - heading "Assets by currency" [level=2] [ref=e185]
                  - paragraph [ref=e186]: Holdings grouped by denomination
                - generic [ref=e187]: 1 currency
              - generic [ref=e188]:
                - generic [ref=e189]: Currency
                - generic [ref=e190]: Value
                - generic [ref=e191]: Share of assets
                - generic [ref=e192]: Assets
              - generic [ref=e193]:
                - generic [ref=e194]:
                  - generic [ref=e195]: $
                  - generic [ref=e196]:
                    - generic [ref=e197]: USD
                    - generic [ref=e198]: United States Dollar
                - generic [ref=e199]: $410,000.00
                - generic [ref=e203]: 100%
                - generic [ref=e204]: "4"
            - generic [ref=e205]:
              - heading "Asset distribution" [level=2] [ref=e206]
              - paragraph [ref=e207]: By count across asset classes
              - generic [ref=e209]:
                - img [ref=e210]
                - generic [ref=e214]:
                  - generic [ref=e215]: Total assets
                  - generic [ref=e216]: "4"
                  - generic [ref=e217]: "% by count"
              - generic [ref=e218]:
                - generic [ref=e219]:
                  - generic [ref=e220]:
                    - generic [ref=e223]: Fiat
                    - generic [ref=e224]: 50.0%
                  - generic [ref=e228]: 2 assets
                - generic [ref=e229]:
                  - generic [ref=e230]:
                    - generic [ref=e233]: Crypto
                    - generic [ref=e234]: 50.0%
                  - generic [ref=e238]: 2 assets
```

# Test source

```ts
  1  | require('dotenv').config();
  2  | 
  3  | class SignInPage {
  4  |     constructor(page) {
  5  |         this.page = page
  6  |         this.signInLink = page.getByRole('link', { name: 'Sign In' }).first();
  7  |         this.emailInput = page.getByPlaceholder('Enter your email');
  8  |         this.passwordInput = page.getByPlaceholder('Enter your password');
  9  |         this.signInButton = page.getByRole('button', { name: 'Sign in' }).first();
  10 |         this.closeButton = page.locator('.driver-popover-close-btn');
  11 |         
  12 |     }
  13 | 
  14 |     async goto() {
  15 |         await this.page.goto('/');
  16 |     }
  17 | 
  18 |     async signIn() {
  19 |         await this.signInLink.click();
  20 |         await this.emailInput.fill(process.env.USER_EMAIL);
  21 |         await this.passwordInput.fill(process.env.USER_PASSWORD);
  22 |         await this.signInButton.click();
> 23 |         await this.closeButton.click();
     |                                ^ Error: locator.click: Test timeout of 30000ms exceeded.
  24 |         // if (await this.closeButton.isVisible()) {
  25 |         // await this.closeButton.click();
  26 |         // }
  27 | 
  28 |     
  29 |         
  30 |     }
  31 | 
  32 |     async signInWithCredentials(email, password) {
  33 |         await this.signInLink.click();
  34 |         await this.emailInput.fill(email);
  35 |         await this.passwordInput.fill(password);
  36 |         await this.signInButton.click();
  37 |     }
  38 | }
  39 | 
  40 | module.exports = SignInPage;
```