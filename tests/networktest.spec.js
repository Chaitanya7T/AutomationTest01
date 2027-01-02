const { custometest } = require('../utils/fixtures');
const nullpayload = {data: [], message: "No Orders"};

custometest('networkintercept', async ({ authentication }) => 
{
    await authentication.goto('https://rahulshettyacademy.com/client/#/dashboard/dash');
    await authentication.route('https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*', async route =>
    {
        const response = await authentication.request.fetch(route.request());
        await route.fulfill({response, body: JSON.stringify(nullpayload)});
    });
    await authentication.locator('button[routerlink="/dashboard/myorders"]').click();
    //await authentication.pause();

})