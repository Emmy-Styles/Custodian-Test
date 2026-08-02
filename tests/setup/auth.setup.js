const { test, expect } = require('@playwright/test');
const SignInPage = require('../../Pages/SignInPage');

test('Authenticate', async ({ page }) => {

    const signInPage = new SignInPage(page);

    await signInPage.goto();
    await signInPage.signIn();

    await expect(page).toHaveURL(/\/app/);

    await page.context().storageState({
        path: 'playwright/.auth/user.json'
    });

});