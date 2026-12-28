const base = require('@playwright/test');
const {test, expect, request} = require('@playwright/test');
let webcontext;
exports.custometest =  base.test.extend({authentication: async ({ browser }, use) => 
    {
        const context = await browser.newContext();
        const page = await context.newPage();
        const email = 'chintogowda@gmail.com';
        await page.goto('https://rahulshettyacademy.com/client');
        await page.locator('#userEmail').fill(email);
        await page.locator('#userPassword').fill('Chaitanya@1');
        await page.getByRole('button', { name: 'Login' }).click();
        await page.waitForLoadState('networkidle');

        await use(page);
    },
    createorder: async ({ request,browser }, use) =>
    {
        const loginpayload = {userEmail: "chintogowda@gmail.com", userPassword: "Chaitanya@1"}
        const login = await request.post('https://rahulshettyacademy.com/api/ecom/auth/login', {data: loginpayload});
        const orderpayload = {"orders":[{"country":"Cuba","productOrderedId":"6960eae1c941646b7a8b3ed3"}]}
        expect (login.ok()).toBe(true);
        const response1 = await login.json();
        let token = response1.token;
        const product = await request.post('https://rahulshettyacademy.com/api/ecom/order/create-order', {data: orderpayload, headers: {Authorization: token, ContentType: 'application/json'}});
        expect (product.ok()).toBe(true);
        const response = await product.json();
        const orderid = response.orders[0];
        await use({orderid, token}); 
    }
});