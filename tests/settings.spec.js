const {test, expect } = require('@playwright/test');
const SignInPage = require('../Pages/SignInPage');
const DashboardPage = require('../Pages/DashboardPage');

test.describe('Settings', () => {

    test.beforeEach(async ({page}) => {

        const dashboardPage = new DashboardPage(page);

        await dashboardPage.goToSettings();

    });

    test('Verify user can navigate to Settings @smoke', async ({ page }) => {

        await expect(page).toHaveURL(`${process.env.BASE_URL}app/settings`);

        await expect(page.getByRole('heading', { name: 'User Settings' }).first()).toBeVisible();

    });

    test('Verify user can update profile successfully @smoke', async ({ page }) => {

        // Store current phone number
        const phoneInput = page.getByLabel('Phone number');
        const originalPhone = await phoneInput.inputValue();

        // Generate a unique 10-digit phone number
        const newPhone = `80${Date.now().toString().slice(-8)}`;

        // Update phone number
        await phoneInput.fill(newPhone);

        // Save changes
        await page.getByRole('button', { name: 'Save changes' }).click();

        // Verify success message
        await expect(
            page.getByText('Profile updated')
        ).toBeVisible();

        // Refresh page
        await page.reload();

        // Verify update persisted
        await expect(phoneInput).toHaveValue(newPhone);

        // Restore original phone number
        await phoneInput.fill(originalPhone);

        await page.getByRole('button', { name: 'Save changes' }).click();

        // Verify restore succeeded
        await expect(
            page.getByText('Profile updated')
        ).toBeVisible();

        // Refresh again
        await page.reload();

        // Verify original value restored
        await expect(phoneInput).toHaveValue(originalPhone);

    });

    test('Verify Cancel button discards changes @smoke', async ({ page }) => {

        const firstNameInput = page.getByLabel('First name');
        const lastNameInput = page.getByLabel('Last name')
        const originalFirstName = await firstNameInput.inputValue();
        const originalLastName = await lastNameInput.inputValue();

        await firstNameInput.fill('Thomas')

        await lastNameInput.fill('Sankara')

        await page.getByRole('button', { name: 'Cancel'}).click();

        await expect(firstNameInput).toHaveValue(originalFirstName);

        await expect(lastNameInput).toHaveValue(originalLastName);

        await page.reload();

        await expect(firstNameInput).toHaveValue(originalFirstName);

        await expect(lastNameInput).toHaveValue(originalLastName);
        
    });


});