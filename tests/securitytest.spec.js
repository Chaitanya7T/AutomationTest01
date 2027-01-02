const { custometest } = require('../utils/fixtures');
const nullpayload = {data: [], message: "No Orders"};

custometest('networkintercept', async ({ authentication }) => 
{
    await authentication.locator('button[routerlink="/dashboard/myorders"]').click();
    await authentication.route('https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*', async route =>
    {
        const response = await authentication.request.fetch(route.request());
        await route.continue({url: 'https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/640f9e7c1d5b0f0015e3a226'});
        await authentication.locator('button: has-text("view")').click();
    });
    //await authentication.pause();
})