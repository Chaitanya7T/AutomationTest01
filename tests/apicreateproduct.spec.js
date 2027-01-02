const {test, expect, request} = require('@playwright/test');
const loginpayload = {userEmail: "chintogowda@gmail.com", userPassword: "Chaitanya@1"}
const orderpayload = {"orders":[{"country":"Cuba","productOrderedId":"6960eae1c941646b7a8b3ed3"}]}
let token;

test.beforeAll(async() =>
{
    const apicontext = await request.newContext();
    const login = await apicontext.post('https://rahulshettyacademy.com/api/ecom/auth/login', {data: loginpayload});
    expect (login.ok()).toBe(true);
    const response = await login.json();
    token = response.token;
})

test ('apitestproduct', async ({page, request}) =>
{
    page.addInitScript( token =>
    {
        window.localStorage.setItem('token', token);
    }, token);

    await page.goto('https://rahulshettyacademy.com/client/#/dashboard/dash');
    const product = await request.post('https://rahulshettyacademy.com/api/ecom/order/create-order', {data: orderpayload, headers: {Authorization: token, ContentType: 'application/json'}});
    expect (product.ok()).toBe(true);
    const response = await product.json();
    const orderid = response.orders[0];
    console.log(orderid);
    await page.locator('button[routerlink="/dashboard/myorders"]').click();
    await page.locator('tr').filter({ hasText: orderid }).getByRole('button', { name: 'View' }).click();

    //await page.pause();

    
    
})