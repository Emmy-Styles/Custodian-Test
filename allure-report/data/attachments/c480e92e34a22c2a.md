# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: beneficiaries.spec.js >> Beneficiaries >> Verify user can navigate to the Beneficiaries page @smoke
- Location: tests/beneficiaries.spec.js:15:4

# Error details

```
Test timeout of 30000ms exceeded while running "beforeEach" hook.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for getByRole('button', { name: 'Beneficiaries' })

```

# Test source

```ts
  1  | class DashboardPage {
  2  |     constructor(page) {
  3  |         this.page = page;
  4  | 
  5  |         //Navigation
  6  |         this.overviewButton = page.getByRole('button', { name: 'Overview' });
  7  |         this.assetsButton = page.getByRole('button', { name: 'Assets'});
  8  |         this.invitationsButton = page.getByRole('button', { name: 'Invitations'});
  9  |         this.custodiansButton = page.getByRole('button', { name: 'Custodians' });
  10 |         this.beneficiariesButton = page.getByRole('button', { name: 'Beneficiaries' });
  11 |         this.receivablesButton = page.getByRole('button', { name: 'Receivables' });
  12 |         this.transfersButton = page.getByRole('button', { name: 'Transfers' });
  13 |         this.settingsButton = page.getByRole('button', { name: 'Settings' });
  14 |         this.subscriptionsButton = page.getByRole('button', { name: 'Subscriptions' });
  15 |         this.outstandingPaymentButton = page.getByRole('button', { name: 'Outstanding Payment' });
  16 |         this.signOutButton = page.getByRole('button', { name: 'Sign out' })
  17 | 
  18 |     }
  19 | 
  20 |     async goToOverview() {
  21 |         await this.overviewButton.click();
  22 |     }
  23 | 
  24 |     async goToAssets() {
  25 |         await this.assetsButton.click();
  26 |     }
  27 | 
  28 |     async goToBeneficiaries() {
> 29 |         await this.beneficiariesButton.click();
     |                                        ^ Error: locator.click: Test timeout of 30000ms exceeded.
  30 |     }
  31 | 
  32 |     async goToCustodians() {
  33 |         await this.custodiansButton.click();
  34 |     }
  35 | 
  36 |     async goToReceivables() {
  37 |         await this.receivablesButton.click();
  38 |     }
  39 | 
  40 |     async goToTransfers() {
  41 |         await this.transfersButton.click();
  42 |     }
  43 | 
  44 |     async goToSettings() {
  45 |         await this.settingsButton.click();
  46 |     }
  47 | 
  48 |     async goToSubscriptions() {
  49 |         await this.subscriptionsButton.click();
  50 |     }
  51 | 
  52 |     async goToOutstandingPayments() {
  53 |         await this.outstandingPaymentButton.click();
  54 |     }
  55 | 
  56 |     async signOut() {
  57 |         await this.signOutButton.click();
  58 |     }
  59 | }
  60 | 
  61 | module.exports = DashboardPage;
```