# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: setup/auth.setup.js >> Authenticate
- Location: tests/setup/auth.setup.js:4:1

# Error details

```
Error: locator.click: Error: strict mode violation: getByRole('button', { name: 'x' }) resolved to 2 elements:
    1) <button type="button" class="inline-flex items-center gap-2 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-4 py-2 text-sm font-medium text-emerald-300 transition hover:border-emerald-400/60 hover:bg-emerald-500/20">…</button> aka getByRole('button', { name: 'Export asset snapshot' })
    2) <button type="button" class="driver-popover-next-btn">Next</button> aka getByRole('button', { name: 'Next' })

Call log:
  - waiting for getByRole('button', { name: 'x' })

```

# Page snapshot

```yaml
- generic [ref=e1]:
  - generic:
    - generic:
      - complementary:
        - generic:
          - generic:
            - img "Custodian Logo"
        - generic:
          - navigation:
            - generic:
              - paragraph: Main
              - list:
                - listitem:
                  - button "Overview":
                    - generic:
                      - img
                    - generic: Overview
                - listitem:
                  - button "Assets":
                    - generic:
                      - img
                    - generic: Assets
                - listitem:
                  - button "Invitations":
                    - generic:
                      - img
                    - generic: Invitations
                - listitem:
                  - button "Custodians":
                    - generic:
                      - img
                    - generic: Custodians
                - listitem:
                  - button "Beneficiaries":
                    - generic:
                      - img
                    - generic: Beneficiaries
                - listitem:
                  - button "Receivables":
                    - generic:
                      - img
                    - generic: Receivables
                - listitem:
                  - button "Transfers":
                    - generic:
                      - img
                    - generic: Transfers
                - listitem:
                  - button "Settings":
                    - generic:
                      - img
                    - generic: Settings
            - generic:
              - paragraph: Billing
              - list:
                - listitem:
                  - button "Subscriptions":
                    - generic:
                      - img
                    - generic: Subscriptions
                - listitem:
                  - button "Outstanding Payment":
                    - generic:
                      - img
                    - generic: Outstanding Payment
          - generic:
            - generic:
              - generic: TC
              - generic:
                - paragraph: Testing Custodiann
                - paragraph: testingcstd@yopmail.com
            - button "Sign out":
              - generic:
                - generic:
                  - img
                - text: Sign out
      - generic:
        - banner:
          - generic:
            - generic:
              - heading "Home" [level=1]
            - generic:
              - button:
                - img
        - main:
          - generic:
            - generic:
              - generic:
                - generic:
                  - generic:
                    - img
                  - generic:
                    - heading "Asset Secret Update Required" [level=3]
                    - paragraph: Your asset secret needs to be updated. Changing it regenerates your custodian keys and shares them with your custodians again.
                    - button "Review Security Settings"
            - generic [ref=e2]:
              - generic [ref=e3]:
                - paragraph [ref=e4]: Portfolio Overview
                - heading "Good evening, Testing." [level=1] [ref=e5]
                - paragraph [ref=e6]: Monitor assets, custodians, and beneficiaries from a single overview.
              - button "Export asset snapshot" [ref=e9] [cursor=pointer]:
                - img [ref=e10]
                - text: Export asset snapshot
            - generic:
              - generic:
                - generic:
                  - generic:
                    - generic:
                      - generic: Total assets
                      - generic:
                        - img
                    - generic: "4"
                    - generic: Across 2 classes
                  - generic:
                    - generic:
                      - generic: Currencies
                      - generic:
                        - img
                    - generic: "1"
                    - generic: USD
                  - generic:
                    - generic:
                      - generic: Custodians
                      - generic:
                        - img
                    - generic: "1"
                    - generic: Trusted guardians
                  - generic:
                    - generic:
                      - generic: Beneficiaries
                      - generic:
                        - img
                    - generic: "2"
                    - generic: Named recipients
                - generic:
                  - generic:
                    - generic:
                      - generic:
                        - heading "Assets by currency" [level=2]
                        - paragraph: Holdings grouped by denomination
                      - generic: 1 currency
                    - generic:
                      - generic: Currency
                      - generic: Value
                      - generic: Share of assets
                      - generic: Assets
                    - generic:
                      - generic:
                        - generic: $
                        - generic:
                          - generic: USD
                          - generic: United States Dollar
                      - generic: $410,000.00
                      - generic:
                        - generic: 100%
                      - generic: "4"
                  - generic:
                    - heading "Asset distribution" [level=2]
                    - paragraph: By count across asset classes
                    - generic:
                      - generic:
                        - img
                        - generic:
                          - generic: Total assets
                          - generic: "4"
                          - generic: "% by count"
                    - generic:
                      - generic:
                        - generic:
                          - generic:
                            - generic: Fiat
                          - generic: 50.0%
                        - generic:
                          - generic: 2 assets
                      - generic:
                        - generic:
                          - generic:
                            - generic: Crypto
                          - generic: 50.0%
                        - generic:
                          - generic: 2 assets
  - dialog "Welcome to Custodian Dashboard!" [ref=e14]:
    - button "Close" [active] [ref=e15] [cursor=pointer]: ×
    - banner [ref=e17]: Welcome to Custodian Dashboard!
    - generic [ref=e18]: This is your command center for managing everything related to your account. Let's take a quick tour!
    - contentinfo [ref=e19]:
      - generic [ref=e20]: 1 of 10
      - generic [ref=e21]:
        - button "Previous" [disabled]
        - button "Next" [ref=e22] [cursor=pointer]
  - img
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
  10 |         this.closeButton = page.getByRole('button', { name: 'x' });
  11 |     }
  12 | 
  13 |     async goto() {
  14 |         await this.page.goto('/');
  15 |     }
  16 | 
  17 |     async signIn() {
  18 |         await this.signInLink.click();
  19 |         await this.emailInput.fill(process.env.USER_EMAIL);
  20 |         await this.passwordInput.fill(process.env.USER_PASSWORD);
  21 |         await this.signInButton.click();
  22 |        
> 23 |         await this.closeButton.click();
     |                                ^ Error: locator.click: Error: strict mode violation: getByRole('button', { name: 'x' }) resolved to 2 elements:
  24 |     
  25 |         
  26 |     }
  27 | 
  28 |     async signInWithCredentials(email, password) {
  29 |         await this.signInLink.click();
  30 |         await this.emailInput.fill(email);
  31 |         await this.passwordInput.fill(password);
  32 |         await this.signInButton.click();
  33 |     }
  34 | }
  35 | 
  36 | module.exports = SignInPage;
```