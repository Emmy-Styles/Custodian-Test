const { test, expect } = require('@playwright/test');

test('Can access Assets API', async ({ request }) => {

    const response = await request.get(
        `${process.env.API_BASE_URL}/api/v1/asset?page=1&page_size=20`
    );

    console.log('Status:', response.status());

    const body = await response.text();
    console.log(body);
});