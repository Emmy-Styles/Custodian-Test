# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: authentication.spec.js >> Authentication >> Verify user can sign out @smoke
- Location: tests/authentication.spec.js:32:5

# Error details

```
ReferenceError: Navigation is not defined
```

# Test source

```ts
  1  | class DashboardPage {
  2  |     constructor(page) {
  3  |         this.page = page;
  4  | 
> 5  |         Navigation
     |         ^ ReferenceError: Navigation is not defined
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
  25 |         await this.page.goto(`${process.env.BASE_URL}app/assets`);
  26 |     }
  27 | 
  28 |     async goToBeneficiaries() {
  29 |         await this.page.goto(`${process.env.BASE_URL}app/beneficiaries`);
  30 |     }
  31 | 
  32 |     async goToCustodians() {
  33 |         await this.page.goto(`${process.env.BASE_URL}app/custodians`);
  34 |     }
  35 | 
  36 |     async goToReceivables() {
  37 |         await this.page.goto(`${process.env.BASE_URL}app/receivables`);
  38 |     }
  39 | 
  40 |     async goToTransfers() {
  41 |         await this.page.goto(`${process.env.BASE_URL}app/transfers`);
  42 |     }
  43 | 
  44 |     async goToSettings() {
  45 |         await this.page.goto(`${process.env.BASE_URL}app/settings`);
  46 |     }
  47 | 
  48 |     async goToSubscriptions() {
  49 |         await this.page.goto(`${process.env.BASE_URL}app/billing/subscriptions`);
  50 |     }
  51 | 
  52 |     async goToOutstandingPayments() {
  53 |         await this.page.goto(`${process.env.BASE_URL}app/billing/outstanding-payment`);
  54 |     }
  55 | 
  56 |     async signOut() {
  57 |         await this.signOutButton.click();
  58 |     }
  59 | }
  60 | 
  61 | module.exports = DashboardPage;
```