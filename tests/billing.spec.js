const {test, expect } = require('@playwright/test');
const SignInPage = require('../Pages/SignInPage');
const DashboardPage = require('../Pages/DashboardPage');

test.describe('Billing', () => {

    test('Verify user has an active subscription @smoke', async({page}) => {

        const dashboardPage = new DashboardPage(page);
        
        await dashboardPage.goToSubscriptions();

        await page.getByRole('cell', { name: /SUB_/ }).first().click();

        await expect(page).toHaveURL(/\/billing\/subscriptions\/.+/);
        await expect(page.locator('span').filter({ hasText: 'Active' })).toBeVisible();

        });

    
});