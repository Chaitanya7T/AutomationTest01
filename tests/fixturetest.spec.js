const {test, expect} = require('@playwright/test');
const { custometest } = require('../utils/fixtures');

custometest('testcase01', async ({ authentication, createorder }) => 
{
    await authentication.goto('https://rahulshettyacademy.com/client/#/dashboard/dash');
    await authentication.locator('button[routerlink="/dashboard/myorders"]').click();
    await authentication.locator("tbody").waitFor();
    expect (await authentication.locator('tr').filter({ hasText: createorder.orderid })).toBeVisible();
    await authentication.locator('tr').filter({ hasText: createorder.orderid }).getByRole('button', { name: 'View' }).click();  
    //await authentication.pause();

})