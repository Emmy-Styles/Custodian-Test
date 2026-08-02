const {test, expect } = require('@playwright/test');
const SignInPage = require('../Pages/SignInPage');
const DashboardPage = require('../Pages/DashboardPage');

test.describe('Beneficiaries', () => {

    test.beforeEach(async ({page}) => {

        const dashboardPage = new DashboardPage(page);

        await dashboardPage.goToBeneficiaries();

    });

   test('Verify user can navigate to the Beneficiaries page @smoke', async ({ page }) => {


        await expect(page).toHaveURL(/\/beneficiaries/);
        await expect(page.getByRole('heading', { name: 'Beneficiaries' }).first()).toBeVisible();
    
    });

    test('Verify user can add a beneficiary successfully @smoke', async ({ page }) => {

        await page.getByRole('button', { name: 'Add beneficiary'}).click();

        const email = `tc${Date.now()}@yopmail.com`;

        const emailField = page.getByRole('textbox', { name: 'Email*' });

        await expect(emailField).toBeVisible();
        await expect(emailField).toBeEditable();

        await emailField.click();
        await emailField.fill(email);

        await expect(emailField).toHaveValue(email);

        await page.getByRole('button', { name: 'Send invite' }).click();

        await expect(page.getByText(`Invitation successfully sent to ${email}`)).toBeVisible();
    
    });

    test('Verify user can view beneficiary details @smoke', async ({ page }) => {

            // Open the first beneficiary
            await page.getByRole('cell', { name: process.env.BENEFICIARY_NAME }).click();

            // Verify navigation
            await expect(page).toHaveURL(/\/beneficiaries\/\d+$/);

            // Verify profile page loaded
            await expect(
                page.getByRole('heading', { name: 'Beneficiary profile' })
            ).toBeVisible();

            await expect(page.getByText(process.env.BENEFICIARY_EMAIL)).toBeVisible();

    });


    test('Verify user can update beneficiary relationship @smoke', async({page}) => {
        await page.getByRole('cell', { name: process.env.BENEFICIARY_NAME2 }).click();
        await page.getByRole('button', { name: 'Update'}).click();
        await page.getByLabel('Relationship*').selectOption({ label: 'Brother' });
        await page.getByRole('button', { name: 'Update Relationship'}).click();

        await expect(page.getByText('Relationship Updated')).toBeVisible();
    });
});