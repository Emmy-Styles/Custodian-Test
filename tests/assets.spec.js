const {test, expect } = require('@playwright/test');
const SignInPage = require('../Pages/SignInPage');
const DashboardPage = require('../Pages/DashboardPage');
const AssetApi = require('../helpers/AssetApi');

test.describe('Assets', () => {


    test.beforeEach(async ({page}) => {
        
        const dashboardPage = new DashboardPage(page);

        await dashboardPage.goToAssets();

    });

   test('Verify user can navigate to the Assets page @smoke', async ({ page }) => {

        await expect(page).toHaveURL(`${process.env.BASE_URL}app/assets`);

        await expect(page.getByRole('heading', { name: 'Assets' }).first()).toBeVisible();

    });

    test('Verify user can create an asset @smoke', async ({ page, request }) => {

        const assetApi = new AssetApi(request);
        const assetTag = `TS-${Date.now()}`;

        await page.getByRole('button', { name: 'Add asset'}).click();

        await page.getByRole('textbox', { name: 'Asset tag' }).fill(assetTag);

        await page.getByLabel('Asset type').selectOption({ label: 'Stocks' });

        await page.getByRole('spinbutton', { name: 'Estimated value' }).fill('100000');

        await page.getByLabel('Beneficiary').selectOption({ label: 'Test Case' });

        await page.getByRole('textbox', { name: 'Secret', exact: true }).fill(process.env.ASSET_SECRET);

        await page.getByRole('textbox', { name: 'Confirm secret' }).fill(process.env.ASSET_SECRET);

        await page.getByRole('textbox', { name: 'Notes' }).fill(process.env.ASSET_DETAILS);

        await page.getByRole('button', { name: 'Create asset'}).click();

        await expect(page.getByRole('cell', { name: assetTag })).toBeVisible();

        // Cleanup ( Delete Asset via API )
        const assetId = await assetApi.getAssetIdByTag(assetTag);

        await assetApi.deleteAsset(assetId);

    });


    test('Verify user can view asset details @smoke', async ({ page }) => {

        await page.getByText('Trust Wallet').click();

        await page.getByRole('button', { name: 'View or Edit Details'}).click();

        await page.getByPlaceholder('Enter your secret').fill(process.env.ASSET_SECRET);

        await page.getByRole('button', { name: 'Unlock'}).click();

        await expect(
            page.getByText("decrypted successfully")
        ).toBeVisible(); 

    });


     test('Verify user can delete asset @smoke', async ({ page, request }) => {

        //Create Asset via API

        const assetApi = new AssetApi(request);

        const assetTag = `TS-${Date.now()}`;

        await assetApi.createAsset(assetTag);

        await page.reload();

        await expect(
            page.getByRole('cell', { name: assetTag })
        ).toBeVisible();

        //Delete asset UI
        
        await page.getByText(assetTag).click();

        page.once('dialog', async dialog => {
            expect(dialog.message()).toBe('Delete this asset? This cannot be undone.');
            await dialog.accept();
        });

        await page.getByRole('button', { name: 'Delete asset'}).click();

        await expect(
            page.getByText('Asset deleted successfully')
        ).toBeVisible();

        await expect(page).toHaveURL(`${process.env.BASE_URL}app/assets`);

        await expect(page.getByRole('cell', { name: assetTag })).toHaveCount(0);



    });

  


});