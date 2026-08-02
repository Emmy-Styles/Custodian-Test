class DashboardPage {
    constructor(page) {
        this.page = page;

        //Navigation
        // this.overviewButton = page.getByRole('button', { name: 'Overview' });
        // this.assetsButton = page.getByRole('button', { name: 'Assets'});
        // this.invitationsButton = page.getByRole('button', { name: 'Invitations'});
        // this.custodiansButton = page.getByRole('button', { name: 'Custodians' });
        // this.beneficiariesButton = page.getByRole('button', { name: 'Beneficiaries' });
        // this.receivablesButton = page.getByRole('button', { name: 'Receivables' });
        // this.transfersButton = page.getByRole('button', { name: 'Transfers' });
        // this.settingsButton = page.getByRole('button', { name: 'Settings' });
        // this.subscriptionsButton = page.getByRole('button', { name: 'Subscriptions' });
        // this.outstandingPaymentButton = page.getByRole('button', { name: 'Outstanding Payment' });
        this.signOutButton = page.getByRole('button', { name: 'Sign out' })

    }

    async goToOverview() {
        await this.overviewButton.click();
    }

    async goToAssets() {
        await this.page.goto(`${process.env.BASE_URL}app/assets`);
    }

    async goToBeneficiaries() {
        await this.page.goto(`${process.env.BASE_URL}app/beneficiaries`);
    }

    async goToCustodians() {
        await this.page.goto(`${process.env.BASE_URL}app/custodians`);
    }

    async goToReceivables() {
        await this.page.goto(`${process.env.BASE_URL}app/receivables`);
    }

    async goToTransfers() {
        await this.page.goto(`${process.env.BASE_URL}app/transfers`);
    }

    async goToSettings() {
        await this.page.goto(`${process.env.BASE_URL}app/settings`);
    }

    async goToSubscriptions() {
        await this.page.goto(`${process.env.BASE_URL}app/billing/subscriptions`);
    }

    async goToOutstandingPayments() {
        await this.page.goto(`${process.env.BASE_URL}app/billing/outstanding-payment`);
    }

    async signOut() {
        await this.signOutButton.click();
    }
}

module.exports = DashboardPage;