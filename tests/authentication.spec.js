const {test, expect } = require('@playwright/test');
const SignInPage = require('../Pages/SignInPage');
const DashboardPage = require('../Pages/DashboardPage')

test.describe('Authentication', () => {

    test('Verify user can sign in with valid credentials @smoke', async({page}) => {
        const signInPage = new SignInPage(page);
        await signInPage.goto();
        await signInPage.signIn();
        await page.getByRole('button', { name: 'Close'}).click();
        await expect(page).toHaveURL(`${process.env.BASE_URL}app`);

    });

     test('Verify user cannot sign in with invalid credentials @smoke', async({page}) => {

        const signInPage = new SignInPage(page);

        await signInPage.goto();

        await signInPage.signInWithCredentials(
            'invalid@yopmail.com',
            'WrongPassword123'
        );

        await expect(page).toHaveURL(`${process.env.BASE_URL}auth/login`);

        await expect(page.getByText(/email and password combination didn't work/i)).toBeVisible();

    });

    test('Verify user can sign out @smoke', async({page}) => {
        const signInPage = new SignInPage(page);
        const dashboardPage = new DashboardPage(page);
        await signInPage.goto();
        await signInPage.signIn();
        await page.getByRole('button', { name: 'Close'}).click();
        await  dashboardPage.signOut();

        await expect(page).toHaveURL(`${process.env.BASE_URL}auth/login`)
    });

});