const{test, expect, request} = require('@playwright/test');
const loginPayload = { userEmail: 'chintogowda@gmail.com', userPassword: 'Chaitanya@1' }; 
const orderPayload = { orders: [{ country: 'India', productOrderedId: '6262e95ae26b7e1a10e89bf0' }] };
let token;
test.beforeAll(async () => 
{
    const apiContext = await request.newContext();
    const loginResponse = await apiContext.post('https://rahulshettyacademy.com/api/ecom/auth/login', { data: loginPayload });
    expect(loginResponse.ok()).toBeTruthy();
    const loginResponseBody = await loginResponse.json();
    token = loginResponseBody.token;
    console.log(token);

})

test('testcase01', async ({ page }) =>
{
    page.addInitScript(token => 
    {
        window.localStorage.setItem('token', token);
    }, token);
    await page.goto('https://rahulshettyacademy.com/client/#/dashboard/dash');
    await expect(page).toHaveURL('https://rahulshettyacademy.com/client/#/dashboard/dash');
    await products.first().waitFor();
    console.log(await products.locator('b').allTextContents());
})