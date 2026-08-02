const {test, expect } = require('@playwright/test');
const SignInPage = require('../Pages/SignInPage');
const DashboardPage = require('../Pages/DashboardPage');

test.describe('Custodians', () => {

    test.beforeEach(async ({page}) => {

        const dashboardPage = new DashboardPage(page);

        await dashboardPage.goToCustodians();

    });

   test('Verify user can navigate to the Custodians page @smoke', async ({ page }) => {


        await expect(page).toHaveURL(`${process.env.BASE_URL}app/custodians`);
        await expect(page.getByRole('heading', { name: 'Custodians' }).first()).toBeVisible();
    
    });

    test('Verify user can add a custodian successfully @smoke', async ({ page }) => {

        await page.getByRole('button', { name: 'Add custodian'}).click();

        await page.getByRole('textbox', { name: 'Email*' }).click();

        const email = `tc${Date.now()}@yopmail.com`;

        await page.getByRole('textbox', { name: 'Email*' }).fill(email);

        await page.getByRole('button', { name: 'Send invite' }).click();

        await expect(page.getByText(`Invitation successfully sent to ${email}`)).toBeVisible();
    
    });

    test('Verify user can view custodian details @smoke', async ({ page }) => {

            // Open the first custodian
            await page.getByRole('cell', { name: 'Test', exact: true }).click();

            // Verify navigation
            await expect(page).toHaveURL(/\/custodians\/\d+$/);

            // Verify profile page loaded
            await expect(
                page.getByRole('heading', { name: 'Custodian profile' })
            ).toBeVisible();

            await expect(page.getByText('Name')).toBeVisible();
            await expect(page.getByText('Email')).toBeVisible();
            await expect(page.getByText('Phone')).toBeVisible();

    });    


});